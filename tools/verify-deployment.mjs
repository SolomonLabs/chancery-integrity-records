#!/usr/bin/env node
//
// Verify a retained deployment record against finalized chain state.
//
//   node tools/verify-deployment.mjs --rpc <url> [--release builds/<record>/]
//
// The latest retained DEP record is used for current finalized chain state.
// --release may identify an older record in the same chain, but RPC checks can
// verify current state only. Every retained payload file in the chain is checked
// against its complete record manifest. Files omitted from a public slice are
// not required locally.
//
// Exit codes: 0 all checks passed, 1 one or more failed, 2 usage error.

import { createHash } from "node:crypto";
import {
    existsSync,
    readFileSync,
    readdirSync,
    statSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SQUADS_PROGRAM = "SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf";
const LOADER = "BPFLoaderUpgradeab1e11111111111111111111111";
const SYSTEM_PROGRAM = "11111111111111111111111111111111";
const SOURCE_REPOSITORY = "https://github.com/SolomonLabs/chancery.git";
const BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
const REPOSITORY_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_BUILDS_DIRECTORY = join(REPOSITORY_ROOT, "builds");

function base58Decode(text) {
    let value = 0n;
    for (const character of text) {
        const index = BASE58.indexOf(character);
        if (index < 0) throw new Error("invalid base58 character " + character);
        value = value * 58n + BigInt(index);
    }
    const bytes = [];
    while (value > 0n) {
        bytes.unshift(Number(value & 0xffn));
        value >>= 8n;
    }
    let leading = 0;
    while (leading < text.length && text[leading] === "1") leading += 1;
    return Uint8Array.from([...new Array(leading).fill(0), ...bytes]);
}

function base58Encode(bytes) {
    let value = 0n;
    for (const byte of bytes) value = (value << 8n) | BigInt(byte);
    let output = "";
    while (value > 0n) {
        output = BASE58[Number(value % 58n)] + output;
        value /= 58n;
    }
    let leading = 0;
    while (leading < bytes.length && bytes[leading] === 0) leading += 1;
    return "1".repeat(leading) + output;
}

const FIELD_MODULUS = (1n << 255n) - 19n;
const CURVE_D = (-121665n * modPow(121666n, FIELD_MODULUS - 2n, FIELD_MODULUS))
    % FIELD_MODULUS;

function modPow(base, exponent, modulus) {
    let result = 1n;
    let value = base % modulus;
    let power = exponent;
    while (power > 0n) {
        if ((power & 1n) === 1n) result = (result * value) % modulus;
        value = (value * value) % modulus;
        power >>= 1n;
    }
    return result;
}

function isOnCurve(bytes) {
    let y = 0n;
    for (let index = 31; index >= 0; index -= 1) {
        y = (y << 8n) | BigInt(bytes[index]);
    }
    y &= (1n << 255n) - 1n;
    if (y >= FIELD_MODULUS) return false;

    const ySquared = (y * y) % FIELD_MODULUS;
    const numerator = (ySquared - 1n + FIELD_MODULUS) % FIELD_MODULUS;
    const denominator = (
        ((CURVE_D + FIELD_MODULUS) % FIELD_MODULUS) * ySquared + 1n
    ) % FIELD_MODULUS;
    const xSquared = (
        numerator * modPow(denominator, FIELD_MODULUS - 2n, FIELD_MODULUS)
    ) % FIELD_MODULUS;
    if (xSquared === 0n) return true;

    let x = modPow(xSquared, (FIELD_MODULUS + 3n) / 8n, FIELD_MODULUS);
    if ((x * x) % FIELD_MODULUS !== xSquared) {
        x = (
            x * modPow(2n, (FIELD_MODULUS - 1n) / 4n, FIELD_MODULUS)
        ) % FIELD_MODULUS;
        if ((x * x) % FIELD_MODULUS !== xSquared) return false;
    }
    return true;
}

function findProgramAddress(seeds, programAddress) {
    const program = base58Decode(programAddress);
    for (let bump = 255; bump >= 0; bump -= 1) {
        const hash = createHash("sha256");
        for (const seed of seeds) hash.update(Buffer.from(seed));
        hash.update(Buffer.from([bump]));
        hash.update(Buffer.from(program));
        hash.update(Buffer.from("ProgramDerivedAddress"));
        const digest = new Uint8Array(hash.digest());
        if (!isOnCurve(digest)) return [base58Encode(digest), bump];
    }
    throw new Error("no off-curve address found");
}

function deriveSquadsVault(multisigAddress) {
    return findProgramAddress(
        [
            Buffer.from("multisig"),
            base58Decode(multisigAddress),
            Buffer.from("vault"),
            Buffer.from([0]),
        ],
        SQUADS_PROGRAM,
    )[0];
}

function sha256File(path) {
    return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function sha256Bytes(bytes) {
    return createHash("sha256").update(bytes).digest("hex");
}

function readJson(path, label) {
    if (!existsSync(path)) throw new Error(label + " is missing: " + path);
    return JSON.parse(readFileSync(path, "utf8"));
}

function listFiles(root) {
    const files = [];
    for (const entry of readdirSync(root, { withFileTypes: true })) {
        const path = join(root, entry.name);
        if (entry.isDirectory()) {
            files.push(...listFiles(path));
        } else if (entry.isFile()) {
            files.push(path);
        }
    }
    return files;
}

function detectRecordId(base) {
    const matches = readdirSync(base)
        .map((name) => /^(DEP-\d{5})_MAN-artifact-manifest\.json$/u.exec(name))
        .filter((match) => match !== null);
    if (matches.length !== 1) {
        throw new Error(
            "record directory must contain exactly one DEP-xxxxx manifest: " + base,
        );
    }
    return matches[0][1];
}

function loadRecord(directory) {
    const base = resolve(directory);
    if (!existsSync(base) || !statSync(base).isDirectory()) {
        throw new Error("deployment record directory is missing: " + base);
    }
    const id = detectRecordId(base);
    const paths = {
        plan: join(base, id + "_PLAN-deployment-batch.json"),
        manifest: join(base, id + "_MAN-artifact-manifest.json"),
        attestation: join(base, id + "_ATT-deployer-attestation.json"),
        verification: join(base, id + "_VER-verification.json"),
        sourceProvenance: join(base, "payload", "release", "source-provenance.json"),
        sbfArtifact: join(base, "payload", "release", "sbf-artifact.json"),
        binary: join(base, "payload", "release", "chancery.so"),
    };
    return {
        id,
        base,
        paths,
        plan: readJson(paths.plan, id + " plan"),
        manifest: readJson(paths.manifest, id + " manifest"),
        sourceProvenance: readJson(paths.sourceProvenance, id + " source provenance"),
        sbfArtifact: readJson(paths.sbfArtifact, id + " SBF artifact"),
    };
}

function recordNumber(id) {
    const match = /^DEP-(\d{5})$/u.exec(id);
    if (match === null) throw new Error("invalid deployment record id: " + id);
    return Number.parseInt(match[1], 10);
}

function loadRetainedRecords(buildsDirectory) {
    const base = resolve(buildsDirectory);
    if (!existsSync(base) || !statSync(base).isDirectory()) {
        throw new Error("builds directory is missing: " + base);
    }

    const records = [];
    const ids = new Set();
    for (const entry of readdirSync(base, { withFileTypes: true })) {
        if (!entry.isDirectory() || !entry.name.startsWith("DEP-")) continue;
        const record = loadRecord(join(base, entry.name));
        if (ids.has(record.id)) {
            throw new Error("duplicate retained deployment record id: " + record.id);
        }
        ids.add(record.id);
        records.push(record);
    }
    if (records.length === 0) {
        throw new Error("no retained DEP records found in: " + base);
    }
    records.sort((left, right) => recordNumber(left.id) - recordNumber(right.id));
    return records;
}

function findPredecessor(record, records) {
    const previous = record.plan.previous_batch;
    if (previous === null || previous === undefined) return null;
    const predecessor = records.find(
        (candidate) => candidate.id === previous.record_id,
    );
    if (predecessor === undefined) {
        throw new Error("predecessor record is not retained: " + previous.record_id);
    }
    return predecessor;
}

function deploymentChain(currentRecord, records) {
    const reversed = [];
    const visited = new Set();
    let record = currentRecord;
    while (record !== null) {
        if (visited.has(record.id)) {
            throw new Error("deployment record predecessor cycle at: " + record.id);
        }
        visited.add(record.id);
        reversed.push(record);
        record = findPredecessor(record, records);
    }
    return reversed.reverse();
}

function localPayloadPath(manifestPath) {
    if (manifestPath.startsWith("payload/")) return manifestPath;
    const marker = "/payload/";
    const index = manifestPath.indexOf(marker);
    return index < 0 ? null : "payload/" + manifestPath.slice(index + marker.length);
}

function retainedPayloadErrors(record) {
    const manifestEntries = new Map();
    for (const artifact of record.manifest.artifacts ?? []) {
        const path = localPayloadPath(String(artifact.path ?? ""));
        if (path !== null) manifestEntries.set(path, artifact);
    }

    const errors = [];
    const files = listFiles(join(record.base, "payload"));
    for (const path of files) {
        const localPath = relative(record.base, path).replaceAll("\\", "/");
        const artifact = manifestEntries.get(localPath);
        if (artifact === undefined) {
            errors.push(localPath + ": expected manifest entry; actual missing");
            continue;
        }
        const size = statSync(path).size;
        const hash = sha256File(path);
        if (size !== artifact.size_bytes) {
            errors.push(
                localPath + ": expected size_bytes " + artifact.size_bytes
                    + "; actual " + size,
            );
        }
        if (hash !== artifact.sha256) {
            errors.push(
                localPath + ": expected sha256 " + artifact.sha256
                    + "; actual " + hash,
            );
        }
    }
    return { errors, retainedCount: files.length };
}

function normalizeRole(role) {
    if (role === "consolidation:enforcement") return "enforcement";
    if (role === "consolidation:insurance_admin") return "insurance_admin";
    return role;
}

function loadInitialEvidence(record) {
    const base = join(record.base, "payload", "deployment");
    return {
        deployment: readJson(
            join(base, "chancery-deployment.json"),
            record.id + " deployment evidence",
        ),
        final: readJson(
            join(base, "final-deployment-evidence.json"),
            record.id + " final deployment evidence",
        ),
        multisigs: readJson(
            join(base, "multisig-finalization-evidence.json"),
            record.id + " multisig finalization evidence",
        ),
    };
}

function authorityExpectations(initialEvidence, currentRecord) {
    const expectations = (initialEvidence.multisigs.multisigs ?? []).map((entry) => {
        const role = normalizeRole(entry.role);
        const vault = deriveSquadsVault(entry.multisig_address);
        const recordedVault = role === "program_upgrade_authority"
            ? initialEvidence.final.live_upgrade_authority
            : initialEvidence.final.authorities?.[role] ?? null;
        return {
            role,
            multisigAddress: entry.multisig_address,
            vault,
            recordedVault,
            threshold: entry.threshold,
            minimumVotingMembers: entry.minimum_vote_capable_members,
            minimumTimeLockSeconds: Math.max(
                entry.time_lock_seconds,
                entry.minimum_time_lock_seconds ?? entry.time_lock_seconds,
            ),
            members: null,
        };
    });

    if (currentRecord.plan.batch_kind === "program_upgrade") {
        const binding = readJson(
            join(
                currentRecord.base,
                "payload",
                "upgrade",
                "squads-binding-evidence.json",
            ),
            currentRecord.id + " Squads binding evidence",
        );
        const stable = binding.verification?.stable;
        if (stable === undefined) {
            throw new Error(currentRecord.id + " stable Squads binding is missing");
        }
        const expected = expectations.find(
            (entry) => entry.role === "program_upgrade_authority",
        );
        if (expected === undefined) {
            throw new Error("program upgrade authority evidence is missing");
        }
        expected.multisigAddress = stable.multisigAddress;
        expected.vault = stable.vaultAddress;
        expected.recordedVault = stable.vaultAddress;
        expected.threshold = stable.threshold;
        expected.minimumTimeLockSeconds = Math.max(
            expected.minimumTimeLockSeconds,
            stable.timeLockSeconds,
        );
        expected.members = stable.members.map((member) => ({
            address: member.key,
            permissionsMask: member.permissionsMask,
        }));
    }
    return expectations;
}

function currentDeployment(currentRecord, initialEvidence) {
    if (currentRecord.plan.batch_kind === "initial_deployment") {
        return {
            programId: initialEvidence.final.program_id,
            programDataAddress: initialEvidence.final.programdata_address,
            binaryHash: initialEvidence.final.live_elf_sha256,
            slot: BigInt(initialEvidence.deployment.program.lastDeploySlot),
            upgradeAuthority: initialEvidence.final.live_upgrade_authority,
            programDataHash: null,
            imageCapacity: null,
        };
    }
    if (currentRecord.plan.batch_kind === "program_upgrade") {
        const release = readJson(
            join(currentRecord.base, "payload", "upgrade", "upgrade-release.json"),
            currentRecord.id + " upgrade release",
        );
        return {
            programId: release.programAddress,
            programDataAddress: release.programDataAddress,
            binaryHash: release.candidateImage.artifactSha256,
            slot: BigInt(release.postUpgrade.programDataSlot),
            upgradeAuthority: release.postUpgrade.upgradeAuthorityAddress,
            programDataHash: release.postUpgrade.programData.dataSha256,
            imageCapacity: release.candidateImage.capacityBytes,
        };
    }
    throw new Error("unsupported record kind: " + currentRecord.plan.batch_kind);
}

class Reader {
    constructor(data) {
        this.data = data;
        this.offset = 0;
    }

    bytes(length) {
        if (this.offset + length > this.data.length) {
            throw new Error("Squads multisig account is truncated");
        }
        const output = this.data.subarray(this.offset, this.offset + length);
        this.offset += length;
        return output;
    }

    u8() {
        return this.bytes(1)[0];
    }

    u16() {
        return this.bytes(2).readUInt16LE(0);
    }

    u32() {
        return this.bytes(4).readUInt32LE(0);
    }

    publicKey() {
        return base58Encode(this.bytes(32));
    }
}

function decodeMultisig(data) {
    const reader = new Reader(data);
    reader.bytes(8);
    reader.publicKey();
    const configAuthorityRaw = reader.publicKey();
    const threshold = reader.u16();
    const timeLockSeconds = reader.u32();
    reader.bytes(16);
    const rentCollectorTag = reader.u8();
    if (rentCollectorTag !== 0 && rentCollectorTag !== 1) {
        throw new Error("Squads rent collector option is invalid");
    }
    const rentCollector = rentCollectorTag === 1 ? reader.publicKey() : null;
    reader.u8();
    const memberCount = reader.u32();
    const members = [];
    for (let index = 0; index < memberCount; index += 1) {
        members.push({
            address: reader.publicKey(),
            permissionsMask: reader.u8(),
        });
    }
    return {
        configAuthority: configAuthorityRaw === SYSTEM_PROGRAM
            ? null
            : configAuthorityRaw,
        threshold,
        timeLockSeconds,
        rentCollector,
        members,
    };
}

function decodeProgram(data) {
    if (data.length !== 36 || data.readUInt32LE(0) !== 2) {
        throw new Error("invalid upgradeable-loader Program account");
    }
    return base58Encode(data.subarray(4, 36));
}

function decodeProgramData(data) {
    if (data.length < 13 || data.readUInt32LE(0) !== 3) {
        throw new Error("invalid upgradeable-loader ProgramData account");
    }
    const authorityTag = data.readUInt8(12);
    if (authorityTag !== 0 && authorityTag !== 1) {
        throw new Error("invalid ProgramData authority option");
    }
    const headerLength = authorityTag === 1 ? 45 : 13;
    return {
        slot: data.readBigUInt64LE(4),
        upgradeAuthority: authorityTag === 1
            ? base58Encode(data.subarray(13, 45))
            : null,
        image: data.subarray(headerLength),
    };
}

let rpcId = 0;

async function rpcCall(url, method, params) {
    rpcId += 1;
    const response = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: rpcId, method, params }),
    });
    if (!response.ok) throw new Error(method + ": HTTP " + response.status);
    const body = await response.json();
    if (body.error) throw new Error(method + ": " + body.error.message);
    return body.result;
}

async function getAccount(url, address) {
    const result = await rpcCall(url, "getAccountInfo", [
        address,
        { encoding: "base64", commitment: "finalized" },
    ]);
    if (result?.value === null || result?.value === undefined) return null;
    if (Number(result.value.lamports) === 0) return null;
    return {
        owner: result.value.owner,
        executable: result.value.executable === true,
        data: Buffer.from(result.value.data[0], "base64"),
    };
}

let failures = 0;

function section(title) {
    console.log("\n" + title + "\n" + "-".repeat(title.length));
}

function check(label, passed, expected, actual, successDetail = "") {
    if (passed) {
        console.log(
            "  ok " + label
                + (successDetail === "" ? "" : "  " + successDetail),
        );
        return;
    }

    failures += 1;
    console.log("FAIL " + label);
    console.log("       expected: " + expected);
    console.log("       actual:   " + actual);
}

function validateRecord(record) {
    section(record.id + " retained record");
    check(
        "record identity agrees",
        record.plan.record_id === record.id
            && record.manifest.record_id === record.id,
        "plan.record_id and manifest.record_id equal " + record.id,
        "plan.record_id=" + String(record.plan.record_id)
            + "; manifest.record_id=" + String(record.manifest.record_id),
    );
    check(
        "record program agrees",
        record.plan.program_id === record.manifest.program_id,
        String(record.plan.program_id),
        String(record.manifest.program_id),
        String(record.plan.program_id),
    );
    check(
        "record source revision agrees",
        record.plan.source_revision === record.sourceProvenance.source_revision
            && record.manifest.source_revision === record.sourceProvenance.source_revision,
        String(record.sourceProvenance.source_revision),
        "plan.source_revision=" + String(record.plan.source_revision)
            + "; manifest.source_revision=" + String(record.manifest.source_revision),
        String(record.sourceProvenance.source_revision),
    );
    check(
        "record source release agrees",
        record.plan.source_release === record.sourceProvenance.source_release
            && record.manifest.source_release === record.sourceProvenance.source_release,
        String(record.sourceProvenance.source_release),
        "plan.source_release=" + String(record.plan.source_release)
            + "; manifest.source_release=" + String(record.manifest.source_release),
        String(record.sourceProvenance.source_release),
    );

    const binaryHash = sha256File(record.paths.binary);
    check(
        "retained binary matches SBF artifact",
        binaryHash === record.sbfArtifact.artifact_sha256,
        String(record.sbfArtifact.artifact_sha256),
        binaryHash,
        binaryHash,
    );
    const payload = retainedPayloadErrors(record);
    check(
        "retained payload matches complete manifest",
        payload.errors.length === 0,
        "0 retained payload manifest mismatches",
        payload.errors.length === 0
            ? "0 retained payload manifest mismatches"
            : payload.errors.length + " mismatch(es):\n                  "
                + payload.errors.join("\n                  "),
    );
    console.log(
        "       retained payload slice: " + payload.retainedCount
            + " of " + record.manifest.artifact_count + " manifest artifacts",
    );
}

function validatePredecessor(record, predecessor) {
    const previous = record.plan.previous_batch;
    if (previous === null || previous === undefined) return;
    section(record.id + " predecessor");
    check(
        "record id resolves",
        predecessor.id === previous.record_id,
        String(previous.record_id),
        predecessor.id,
        predecessor.id,
    );

    const manifestHash = sha256File(predecessor.paths.manifest);
    check(
        "manifest hash matches predecessor binding",
        manifestHash === previous.manifest_sha256,
        String(previous.manifest_sha256),
        manifestHash,
    );

    const attestationHash = sha256File(predecessor.paths.attestation);
    check(
        "attestation hash matches predecessor binding",
        attestationHash === previous.attestation_sha256,
        String(previous.attestation_sha256),
        attestationHash,
    );

    const verificationHash = sha256File(predecessor.paths.verification);
    check(
        "verification hash matches predecessor binding",
        verificationHash === previous.verification_sha256,
        String(previous.verification_sha256),
        verificationHash,
    );
}

function memberAddressesEqual(actual, expected) {
    return actual.length === expected.length
        && actual.every((member, index) => (
            member.address === expected[index].address
        ));
}

function memberPermissionsWithinBinding(actual, expected) {
    return actual.length === expected.length
        && actual.every((member, index) => (
            member.address === expected[index].address
            && (member.permissionsMask & ~expected[index].permissionsMask) === 0
        ));
}

function formatMemberAddresses(members) {
    return members.map((member) => member.address).join(", ");
}

function formatMembers(members) {
    return members
        .map((member) => member.address + ":" + member.permissionsMask)
        .join(", ");
}

async function verifyChain(rpcUrl, currentRecord, current, authorities) {
    const binary = readFileSync(currentRecord.paths.binary);
    const binaryHash = sha256Bytes(binary);

    section("Deployed program");
    console.log("  program          " + current.programId);
    console.log("  source revision  " + currentRecord.sourceProvenance.source_revision);
    console.log("  source release   " + currentRecord.sourceProvenance.source_release);
    check(
        "current binary matches deployment evidence",
        binaryHash === current.binaryHash,
        current.binaryHash,
        binaryHash,
        current.binaryHash,
    );

    const programAccount = await getAccount(rpcUrl, current.programId);
    check(
        "program account exists",
        programAccount !== null,
        "account at " + current.programId,
        programAccount === null ? "<missing>" : "account present",
    );
    if (programAccount === null) return;
    check(
        "program owned by upgradeable loader",
        programAccount.owner === LOADER,
        LOADER,
        programAccount.owner,
    );
    check(
        "program account executable",
        programAccount.executable === true,
        "true",
        String(programAccount.executable),
    );

    const recordedProgramData = decodeProgram(programAccount.data);
    const derivedProgramData = findProgramAddress(
        [base58Decode(current.programId)],
        LOADER,
    )[0];
    check(
        "ProgramData address derives from program id",
        derivedProgramData === current.programDataAddress,
        current.programDataAddress,
        derivedProgramData,
        derivedProgramData,
    );
    check(
        "program points to recorded ProgramData",
        recordedProgramData === current.programDataAddress,
        current.programDataAddress,
        recordedProgramData,
        recordedProgramData,
    );

    const programDataAccount = await getAccount(rpcUrl, current.programDataAddress);
    check(
        "ProgramData account exists",
        programDataAccount !== null,
        "account at " + current.programDataAddress,
        programDataAccount === null ? "<missing>" : "account present",
    );
    if (programDataAccount === null) return;
    check(
        "ProgramData owned by upgradeable loader",
        programDataAccount.owner === LOADER,
        LOADER,
        programDataAccount.owner,
    );
    if (current.programDataHash !== null) {
        const programDataHash = sha256Bytes(programDataAccount.data);
        check(
            "ProgramData matches upgrade evidence",
            programDataHash === current.programDataHash,
            current.programDataHash,
            programDataHash,
        );
    }

    const programData = decodeProgramData(programDataAccount.data);
    check(
        "deployment slot matches current record",
        programData.slot === current.slot,
        current.slot.toString(),
        programData.slot.toString(),
        programData.slot.toString(),
    );
    check(
        "upgrade authority matches current record",
        programData.upgradeAuthority === current.upgradeAuthority,
        current.upgradeAuthority ?? "<revoked>",
        programData.upgradeAuthority ?? "<revoked>",
        programData.upgradeAuthority ?? "<revoked>",
    );
    if (current.imageCapacity !== null) {
        check(
            "ProgramData capacity matches upgrade evidence",
            programData.image.length === current.imageCapacity,
            String(current.imageCapacity),
            String(programData.image.length),
            String(programData.image.length),
        );
    }

    const deployedPrefixLength = Math.min(programData.image.length, binary.length);
    const deployedPrefixHash = sha256Bytes(
        programData.image.subarray(0, deployedPrefixLength),
    );
    const deployedImageMatches = programData.image.length >= binary.length
        && programData.image.subarray(0, binary.length).equals(binary);
    check(
        "deployed image matches retained binary",
        deployedImageMatches,
        binaryHash + " over " + binary.length + " bytes",
        programData.image.length < binary.length
            ? deployedPrefixHash + " over only " + programData.image.length
                + " available bytes"
            : deployedPrefixHash + " over first " + binary.length + " bytes",
    );

    const padding = programData.image.subarray(binary.length);
    const firstNonZeroPaddingIndex = padding.findIndex((byte) => byte !== 0);
    check(
        "deployed image padding is zero-filled",
        firstNonZeroPaddingIndex === -1,
        "all " + padding.length + " padding bytes equal 0",
        firstNonZeroPaddingIndex === -1
            ? "all " + padding.length + " padding bytes equal 0"
            : "ProgramData image byte "
                + (binary.length + firstNonZeroPaddingIndex)
                + " equals " + padding[firstNonZeroPaddingIndex],
    );

    section("Authorities");
    for (const expected of authorities) {
        const account = await getAccount(rpcUrl, expected.multisigAddress);
        if (account === null) {
            check(
                expected.role + ": multisig exists",
                false,
                "account at " + expected.multisigAddress,
                "<missing>",
            );
            continue;
        }
        check(
            expected.role + ": owned by Squads v4",
            account.owner === SQUADS_PROGRAM,
            SQUADS_PROGRAM,
            account.owner,
        );
        const state = decodeMultisig(account.data);
        const derivedVault = deriveSquadsVault(expected.multisigAddress);
        check(
            expected.role + ": vault derives from multisig",
            derivedVault === expected.vault,
            expected.vault,
            derivedVault,
            derivedVault,
        );
        if (expected.recordedVault !== null) {
            check(
                expected.role + ": retained vault matches derivation",
                expected.recordedVault === expected.vault,
                expected.vault,
                expected.recordedVault,
            );
        }
        check(
            expected.role + ": config authority is null",
            state.configAuthority === null,
            "<null>",
            state.configAuthority ?? "<null>",
        );
        check(
            expected.role + ": rent collector is null",
            state.rentCollector === null,
            "<null>",
            state.rentCollector ?? "<null>",
        );
        const votingMembers = state.members.filter(
            (member) => (member.permissionsMask & 2) === 2,
        ).length;
        check(
            expected.role + ": threshold matches",
            state.threshold === expected.threshold,
            String(expected.threshold),
            String(state.threshold),
            state.threshold + "-of-" + votingMembers,
        );
        if (expected.minimumVotingMembers !== null) {
            check(
                expected.role + ": voting member count meets recorded minimum",
                votingMembers >= expected.minimumVotingMembers,
                "at least " + expected.minimumVotingMembers,
                String(votingMembers),
                String(votingMembers),
            );
        }
        check(
            expected.role + ": timelock meets recorded minimum",
            state.timeLockSeconds >= expected.minimumTimeLockSeconds,
            "at least " + expected.minimumTimeLockSeconds + "s",
            state.timeLockSeconds + "s",
            state.timeLockSeconds + "s",
        );
        if (expected.members !== null) {
            check(
                expected.role + ": member addresses match upgrade binding",
                memberAddressesEqual(state.members, expected.members),
                formatMemberAddresses(expected.members),
                formatMemberAddresses(state.members),
            );
            check(
                expected.role + ": member permissions do not exceed upgrade binding",
                memberPermissionsWithinBinding(state.members, expected.members),
                "each permissions mask no broader than " + formatMembers(expected.members),
                formatMembers(state.members),
            );
        }
    }
}

function argumentValue(flag) {
    const index = process.argv.indexOf(flag);
    if (index < 0) return null;
    const value = process.argv[index + 1];
    return value === undefined || value.startsWith("--") ? null : value;
}

function hasArgument(flag) {
    return process.argv.includes(flag);
}

async function main() {
    const rpcUrl = argumentValue("--rpc");
    const releaseDirectory = argumentValue("--release");
    if (
        rpcUrl === null
        || (hasArgument("--release") && releaseDirectory === null)
    ) {
        console.error("FAIL command arguments");
        console.error(
            "       expected: --rpc <url> [--release builds/<record>/]",
        );
        console.error(
            "       actual:   --rpc " + (rpcUrl ?? "<missing>")
                + "; --release " + (releaseDirectory ?? "<not supplied>"),
        );
        process.exitCode = 2;
        return;
    }

    const requestedRecord = releaseDirectory === null
        ? null
        : loadRecord(releaseDirectory);
    const records = loadRetainedRecords(
        requestedRecord === null
            ? DEFAULT_BUILDS_DIRECTORY
            : dirname(requestedRecord.base),
    );
    const currentRecord = records[records.length - 1];
    const chain = deploymentChain(currentRecord, records);
    const initialRecord = chain[0];

    if (
        requestedRecord !== null
        && !chain.some((record) => record.id === requestedRecord.id)
    ) {
        throw new Error(
            "selected record is not in the latest retained deployment chain: "
                + requestedRecord.id,
        );
    }

    if (requestedRecord !== null && requestedRecord.id !== currentRecord.id) {
        section("Verification scope");
        console.log("  selected record  " + requestedRecord.id);
        console.log("  current record   " + currentRecord.id);
        console.log(
            "  NOTE finalized RPC checks can verify current state only; "
                + "live checks use " + currentRecord.id + ".",
        );
    }

    for (const record of chain) validateRecord(record);
    for (let index = 1; index < chain.length; index += 1) {
        validatePredecessor(chain[index], chain[index - 1]);
    }

    check(
        "authority evidence comes from an initial deployment record",
        initialRecord.plan.batch_kind === "initial_deployment",
        "initial_deployment",
        String(initialRecord.plan.batch_kind),
        initialRecord.id,
    );
    const initialEvidence = loadInitialEvidence(initialRecord);
    const authorities = authorityExpectations(initialEvidence, currentRecord);
    const current = currentDeployment(currentRecord, initialEvidence);
    const upgradeAuthority = authorities.find(
        (entry) => entry.role === "program_upgrade_authority",
    );
    check(
        "ProgramData authority agrees with authority evidence",
        upgradeAuthority !== undefined
            && current.upgradeAuthority === upgradeAuthority.vault,
        upgradeAuthority === undefined
            ? "program upgrade authority evidence containing "
                + (current.upgradeAuthority ?? "<revoked>")
            : upgradeAuthority.vault,
        upgradeAuthority === undefined
            ? "<program upgrade authority evidence missing>"
            : current.upgradeAuthority ?? "<revoked>",
        current.upgradeAuthority ?? "<revoked>",
    );

    await verifyChain(rpcUrl, currentRecord, current, authorities);

    section("Result");
    if (failures !== 0) {
        console.log("  " + failures + " check(s) failed.");
        process.exitCode = 1;
        return;
    }

    console.log("  All retained claims match finalized chain state.\n");
    console.log("  Reproduce the binary independently:");
    console.log("    solana-verify verify-from-repo --remote \\");
    console.log("        --program-id " + current.programId + " " + SOURCE_REPOSITORY + " \\");
    console.log("        --library-name chancery --commit-hash "
        + currentRecord.sourceProvenance.source_revision + " \\");
    console.log("        -- --features "
        + (currentRecord.sbfArtifact.embed_metadata === true ? "embed-metadata" : ""));
}

main().catch((error) => {
    const actual = error instanceof Error ? error.message : String(error);
    console.error("\nFAIL verifier execution");
    console.error("       expected: verification completed without an execution error");
    console.error("       actual:   " + actual);
    process.exitCode = 1;
});
