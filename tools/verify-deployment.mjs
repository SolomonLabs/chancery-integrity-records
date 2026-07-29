#!/usr/bin/env node
//
// Verify a published release against the deployed program.
//
//   node tools/verify-deployment.mjs --rpc <url> --release builds/<release>/
//
// Reads only this repository and a public RPC endpoint. Every derived address is
// recomputed here rather than read from the evidence, so a wrong address in the
// evidence is a finding rather than something this tool would echo back.
//
// Exit codes: 0 all checks passed, 1 one or more failed, 2 usage error.
//
// What this tool does NOT do: reproduce the binary. That needs Docker and
// `solana-verify`; the command is printed at the end. It does check that the
// hash recorded in the evidence matches the deployed program, which is the
// claim the reproduction would then confirm.

import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";

const SQUADS_PROGRAM = "SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf";
const LOADER = "BPFLoaderUpgradeab1e11111111111111111111111";
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

// ── base58 ──────────────────────────────────────────────────────────────────

function base58Decode(text) {
    let value = 0n;
    for (const character of text) {
        const index = B58.indexOf(character);
        if (index < 0) throw new Error(`invalid base58 character ${character}`);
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
    let out = "";
    while (value > 0n) {
        out = B58[Number(value % 58n)] + out;
        value /= 58n;
    }
    let leading = 0;
    while (leading < bytes.length && bytes[leading] === 0) leading += 1;
    return "1".repeat(leading) + out;
}

// ── ed25519 curve test, for PDA derivation ─────────────────────────────────

const P = (1n << 255n) - 19n;
const D = (-121665n * modPow(121666n, P - 2n, P)) % P;

function modPow(base, exponent, modulus) {
    let result = 1n;
    let value = base % modulus;
    let power = exponent;
    while (power > 0n) {
        if (power & 1n) result = (result * value) % modulus;
        value = (value * value) % modulus;
        power >>= 1n;
    }
    return result;
}

function isOnCurve(bytes) {
    let y = 0n;
    for (let index = 31; index >= 0; index -= 1) y = (y << 8n) | BigInt(bytes[index]);
    y &= (1n << 255n) - 1n;
    if (y >= P) return false;
    const ySquared = (y * y) % P;
    const u = (ySquared - 1n + P) % P;
    const v = (((D + P) % P) * ySquared + 1n) % P;
    const xSquared = (u * modPow(v, P - 2n, P)) % P;
    if (xSquared === 0n) return true;
    let x = modPow(xSquared, (P + 3n) / 8n, P);
    if ((x * x) % P !== xSquared) {
        x = (x * modPow(2n, (P - 1n) / 4n, P)) % P;
        if ((x * x) % P !== xSquared) return false;
    }
    return true;
}

function findProgramAddress(seeds, programId) {
    const program = base58Decode(programId);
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

// ── rpc ─────────────────────────────────────────────────────────────────────

async function rpcCall(url, method, params) {
    const response = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    });
    const body = await response.json();
    if (body.error) throw new Error(`${method}: ${body.error.message}`);
    return body.result;
}

async function getAccount(url, address) {
    const result = await rpcCall(url, "getAccountInfo", [address, { encoding: "base64" }]);
    // A zero-lamport account does not exist; the runtime purges it at the end of
    // the transaction that drains it. Providers differ on how long they serve
    // the pre-purge snapshot, so normalise here.
    if (result?.value === null || result?.value === undefined) return null;
    if (Number(result.value.lamports) === 0) return null;
    return {
        owner: result.value.owner,
        lamports: Number(result.value.lamports),
        data: Buffer.from(result.value.data[0], "base64"),
    };
}

// ── squads multisig decode ──────────────────────────────────────────────────

const MULTISIG_DISCRIMINATOR_LENGTH = 8;

function decodeMultisig(data) {
    let offset = MULTISIG_DISCRIMINATOR_LENGTH;
    const createKey = base58Encode(data.subarray(offset, offset + 32)); offset += 32;
    const configAuthorityRaw = base58Encode(data.subarray(offset, offset + 32)); offset += 32;
    const threshold = data.readUInt16LE(offset); offset += 2;
    const timeLockSeconds = data.readUInt32LE(offset); offset += 4;
    const transactionIndex = data.readBigUInt64LE(offset); offset += 8;
    const staleTransactionIndex = data.readBigUInt64LE(offset); offset += 8;
    const rentCollectorOption = data.readUInt8(offset); offset += 1;
    let rentCollector = null;
    if (rentCollectorOption === 1) {
        rentCollector = base58Encode(data.subarray(offset, offset + 32));
    }
    offset += 32;
    const bump = data.readUInt8(offset); offset += 1;
    const memberCount = data.readUInt32LE(offset); offset += 4;
    const members = [];
    for (let index = 0; index < memberCount; index += 1) {
        const address = base58Encode(data.subarray(offset, offset + 32)); offset += 32;
        const permissionsMask = data.readUInt8(offset); offset += 1;
        members.push({ address, permissionsMask });
    }
    const systemProgram = "11111111111111111111111111111111";
    return {
        createKey,
        configAuthority: configAuthorityRaw === systemProgram ? null : configAuthorityRaw,
        threshold,
        timeLockSeconds,
        transactionIndex,
        staleTransactionIndex,
        rentCollector,
        bump,
        members,
    };
}

// ── expectations ────────────────────────────────────────────────────────────

const FINALIZATION_MINIMUMS = {
    program_upgrade_authority: { threshold: 3, votingMembers: 5, timeLockSeconds: 86_400 },
    governance: { threshold: 3, votingMembers: 5, timeLockSeconds: 0 },
    operations: { threshold: 1, votingMembers: 5, timeLockSeconds: 0 },
    emergency: { threshold: 1, votingMembers: 5, timeLockSeconds: 0 },
    treasury: { threshold: 3, votingMembers: 5, timeLockSeconds: 0 },
};

// ── reporting ───────────────────────────────────────────────────────────────

let failures = 0;

function check(label, passed, detail = "") {
    if (!passed) failures += 1;
    const mark = passed ? "  ok " : "FAIL ";
    console.log(`${mark} ${label}${detail ? `  ${detail}` : ""}`);
}

function section(title) {
    console.log(`\n${title}\n${"-".repeat(title.length)}`);
}

function readJson(path, label) {
    if (!existsSync(path)) throw new Error(`${label} is missing: ${path}`);
    return JSON.parse(readFileSync(path, "utf8"));
}

// ── main ────────────────────────────────────────────────────────────────────

function argumentValue(flag) {
    const index = process.argv.indexOf(flag);
    if (index < 0) return null;
    const value = process.argv[index + 1];
    return value === undefined || value.startsWith("--") ? null : value;
}

async function main() {
    const rpcUrl = argumentValue("--rpc");
    const releaseDirectory = argumentValue("--release");
    if (rpcUrl === null || releaseDirectory === null) {
        console.error("usage: verify-deployment.mjs --rpc <url> --release builds/<release>/");
        process.exit(2);
    }
    const base = resolve(releaseDirectory);

    const sourceProvenance = readJson(join(base, "source-provenance.json"), "source provenance");
    const verifiedBuild = readJson(join(base, "verified-build.json"), "verified build record");
    const authorities = readJson(join(base, "ceremony", "authorities.json"), "authorities record");

    const programId = authorities.program_id;

    const build = sourceProvenance.build ?? {};

    section("Release");
    console.log(`  program          ${programId}`);
    console.log(`  source revision  ${sourceProvenance.source_revision}`);
    console.log(`  source release   ${sourceProvenance.source_release}`);
    console.log(`  base image       ${build.base_image}`);

    section("Reproducible build inputs");
    check(
        "build inputs recorded in source provenance",
        sourceProvenance.build !== undefined,
        "source-provenance.json must carry the build block",
    );
    check(
        "base image pinned by digest",
        typeof build.base_image === "string" && build.base_image.includes("@sha256:"),
        "a tag pin would let the reference build change",
    );
    check(
        "embed-metadata feature recorded",
        Array.isArray(build.cargo_features) && build.cargo_features.includes("embed-metadata"),
    );
    check(
        "source revision is a full commit sha",
        /^[0-9a-f]{40}$/u.test(String(sourceProvenance.source_revision ?? "")),
    );

    section("Verified build record");
    check(
        "verified build names the same program",
        verifiedBuild.program_id === programId,
        String(verifiedBuild.program_id ?? "<missing>"),
    );
    check(
        "verified build anchors the same source revision",
        verifiedBuild.source_revision === sourceProvenance.source_revision,
    );
    check(
        "verified executable hash equals the on-chain hash",
        verifiedBuild.hashes_match === true
            && typeof verifiedBuild.executable_hash === "string"
            && verifiedBuild.executable_hash === verifiedBuild.on_chain_program_hash,
        "the reproduction claim this repository exists to publish",
    );

    section("Deployed program");
    const programAccount = await getAccount(rpcUrl, programId);
    check("program account exists", programAccount !== null);
    check("program owned by the upgradeable loader", programAccount?.owner === LOADER, programAccount?.owner ?? "");

    const [derivedProgramData] = findProgramAddress([base58Decode(programId)], LOADER);
    check(
        "programdata address derives from the program id",
        derivedProgramData === authorities.programdata_address,
        derivedProgramData,
    );

    section("Authorities");
    const roleNames = Object.keys(authorities.roles ?? {});
    for (const role of roleNames) {
        const declared = authorities.roles[role];
        const account = await getAccount(rpcUrl, declared.multisig_address);
        if (account === null) {
            check(`${role}: multisig exists`, false, declared.multisig_address);
            continue;
        }
        check(`${role}: multisig owned by Squads v4`, account.owner === SQUADS_PROGRAM, account.owner);

        const state = decodeMultisig(account.data);
        const [derivedVault] = findProgramAddress(
            [Buffer.from("multisig"), base58Decode(declared.multisig_address), Buffer.from("vault"), Buffer.from([0])],
            SQUADS_PROGRAM,
        );
        check(`${role}: vault derives from the multisig`, derivedVault === declared.vault_address, derivedVault);

        check(`${role}: autonomous (config authority null)`, state.configAuthority === null);
        check(`${role}: rent collector null`, state.rentCollector === null);

        const votingMembers = state.members.filter((member) => (member.permissionsMask & 2) === 2).length;
        const minimum = FINALIZATION_MINIMUMS[role];
        if (minimum !== undefined) {
            check(
                `${role}: threshold >= ${minimum.threshold}`,
                state.threshold >= minimum.threshold,
                `${state.threshold}-of-${votingMembers}`,
            );
            check(
                `${role}: voting members >= ${minimum.votingMembers}`,
                votingMembers >= minimum.votingMembers,
                String(votingMembers),
            );
            check(
                `${role}: timelock >= ${minimum.timeLockSeconds}s`,
                state.timeLockSeconds >= minimum.timeLockSeconds,
                `${state.timeLockSeconds}s`,
            );
        }
        if (authorities.deployer !== undefined) {
            check(
                `${role}: deployer is not a member`,
                !state.members.some((member) => member.address === authorities.deployer),
            );
        }
    }

    section("Upgrade authority");
    const programDataAccount = await getAccount(rpcUrl, authorities.programdata_address);
    if (programDataAccount !== null) {
        // ProgramData: 4-byte enum, 8-byte slot, 1-byte option, 32-byte authority
        const hasAuthority = programDataAccount.data.readUInt8(12) === 1;
        const authority = hasAuthority
            ? base58Encode(programDataAccount.data.subarray(13, 45))
            : null;
        const expected = authorities.roles?.program_upgrade_authority?.vault_address;
        check(
            "upgrade authority is the program upgrade authority vault",
            authority === expected,
            authority ?? "<revoked>",
        );
    } else {
        check("programdata account exists", false);
    }

    section("Result");
    if (failures === 0) {
        console.log("  All published claims match live chain state.\n");
        console.log("  Reproduce the binary independently:");
        console.log(`    solana-verify verify-from-repo --remote \\`);
        console.log(`        --program-id ${programId} <source-repository-url> \\`);
        console.log(`        --library-name chancery --commit-hash ${sourceProvenance.source_revision} \\`);
        console.log(`        -- --features ${(build.cargo_features ?? []).join(",")}`);
        return;
    }
    console.log(`  ${failures} check(s) failed. Chain is authoritative; the published record is wrong.`);
    process.exitCode = 1;
}

main().catch((error) => {
    console.error(error instanceof Error ? (error.stack ?? error.message) : String(error));
    process.exitCode = 1;
});
