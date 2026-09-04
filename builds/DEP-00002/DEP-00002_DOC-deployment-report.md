# `DEP-00002` Chancery Mainnet Program Upgrade v1.0.1 Evidence

**Status:** Final

**Owner:** DEPLOYING ENTITY

**Applies to:** ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz on mainnet-beta

**Related:** DEP-00001

---

## Executive statement

This record is the canonical provenance envelope for Chancery program upgrade sequence 2. It binds the reviewed source release, the exact SBF and supporting assurance artefacts, the complete deployment and authority-handoff evidence chain, the record schema used to type the evidence, the report-generation toolkit, and the final PDF packet.

The detached Ed25519 attestation is made by the expected deployer public key `Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8`. The private key is never copied into this record. Verification recomputes every retained file digest, the deterministic artefact root, and the deployer signature.

## Release identity

| Field | Value |
|---|---|
| Batch | `DEP-00002` |
| Kind | program_upgrade |
| Sequence | 2 |
| Network | mainnet / mainnet-beta |
| Program ID | `ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz` |
| Source release | `chancery-v1.0.1` |
| Source revision | `0dafa95d1aded954de098208f0f515d436aa496c` |
| Final execution evidence | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/releases/2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU.json` |
| Previous batch | `DEP-00001` |
| Finalized | 2026-09-03T19:05:26.215Z |

## Evidence architecture

The batch is intentionally self-contained. The signed root covers:

1. Every explicitly planned release, build, formal-verification, deployment, activation, canary, authority-transfer, and final-readback artefact.
2. The exact record-schema material used to validate PLAN, MAN, ATT, VER, EVD, and META.
3. The exact record-schema-toolkit source used to validate the record and render the PDF.
4. The typed evidence-dossier data, detailed evidence-dossier source, base report source, record metadata, and index.

The manifest, cryptographic-summary source, PDF, attestation, and verification receipt are excluded from the artefact root where inclusion would create a cryptographic self-reference. After the manifest is fixed, the final summary and PDF are produced. The deployer attestation signs the manifest hash, artefact root, cryptographic-summary hash, and PDF hash; the verification receipt recomputes and checks all of them.

## Planned retained artefacts

| Stage | Source path | Archive path | Type | Report detail |
|---|---|---|---|---|
| batch-plan | `.mainnet/deployment-batch-plan.json.sha256` | `payload/deployment/deployment-batch-plan.sha256` | checksum-sidecar | hash_only |
| preflight | `.mainnet/deployment-batch-preparation.json` | `payload/deployment/deployment-batch-preparation.json` | deployment-batch-preparation | summary |
| preflight | `.mainnet/deployment-batch-preparation.json.sha256` | `payload/deployment/deployment-batch-preparation.sha256` | checksum-sidecar | hash_only |
| release | `.release/source-provenance.json` | `payload/release/source-provenance.json` | source-provenance | summary |
| release | `artifacts/release-test-receipt.json` | `payload/release/release-test-receipt.json` | release-test-receipt | summary |
| release | `artifacts/release-test-receipt.sha256` | `payload/release/release-test-receipt.sha256` | checksum-sidecar | hash_only |
| release | `artifacts/release-evidence.json` | `payload/release/release-evidence.json` | release-evidence | summary |
| release | `artifacts/release-evidence.sha256` | `payload/release/release-evidence.sha256` | checksum-sidecar | hash_only |
| release | `artifacts/release-artifact-attestation.json` | `payload/release/release-artifact-attestation.json` | release-artifact-attestation | hash_only |
| release | `artifacts/release-artifact-attestation.sha256` | `payload/release/release-artifact-attestation.sha256` | checksum-sidecar | summary |
| release | `artifacts/sbf-artifact.json` | `payload/release/sbf-artifact.json` | sbf-artifact-manifest | summary |
| release | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/program.so` | `payload/release/chancery.so` | solana-sbf-elf | hash_only |
| assurance | `artifacts/formal-verification-evidence.json` | `payload/assurance/formal-verification-evidence.json` | formal-verification-evidence | summary |
| assurance | `artifacts/formal-verification-evidence.sha256` | `payload/assurance/formal-verification-evidence.sha256` | checksum-sidecar | hash_only |
| assurance | `artifacts/qed-readiness.json` | `payload/assurance/qed-readiness.json` | formal-readiness-receipt | summary |
| assurance | `artifacts/qed-readiness.sha256` | `payload/assurance/qed-readiness.sha256` | checksum-sidecar | hash_only |
| assurance | `artifacts/release-readiness.json` | `payload/assurance/release-readiness.json` | release-readiness | summary |
| assurance | `artifacts/generated-artifacts.sha256.json` | `payload/assurance/generated-artifacts.sha256.json` | generated-artifact-digests | summary |
| release | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/idl.json` | `payload/interface/idl.json` | canonical-program-idl | summary |
| assurance | `audits/PROVENANCE.json` | `payload/audit/PROVENANCE.json` | audit-provenance | summary |
| assurance | `audits/accretion/a26sol1/REMEDIATION_LEDGER.json` | `payload/audit/a26sol1/REMEDIATION_LEDGER.json` | audit-remediation-ledger | summary |
| assurance | `audits/accretion/a26sol2/REMEDIATION_LEDGER.json` | `payload/audit/a26sol2/REMEDIATION_LEDGER.json` | audit-remediation-ledger | summary |
| assurance | `audits/POST_AUDIT_FINDINGS.json` | `payload/audit/POST_AUDIT_FINDINGS.json` | audit-post-audit-findings | summary |
| assurance | `audits/MANIFEST.sha256` | `payload/audit/MANIFEST.sha256` | audit-manifest | summary |
| upgrade-plan | `.mainnet/upgrade-records/v1.0.1/upgrade-release-plan.json` | `payload/upgrade/upgrade-release-plan.json` | program-upgrade-plan | summary |
| upgrade-record | `.mainnet/upgrade-records/v1.0.1/RECORD.json` | `payload/upgrade/RECORD.json` | program-upgrade-record-index | summary |
| upgrade-candidate | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/candidate.json` | `payload/upgrade/candidate.json` | program-upgrade-candidate | summary |
| upgrade-preflight | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/pre-upgrade-anchor.json` | `payload/upgrade/pre-upgrade-anchor.json` | pre-upgrade-anchor | summary |
| upgrade-preflight | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/current-program-data.bin` | `payload/upgrade/current-program-data.bin` | current-program-data-image | hash_only |
| upgrade-approval | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/squads-instructions/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json` | `payload/upgrade/squads-instruction.json` | upgrade-loader-instruction | summary |
| upgrade-approval | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/buffer-bindings/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json` | `payload/upgrade/buffer-binding.json` | upgrade-buffer-binding | summary |
| upgrade-approval | `.mainnet/upgrade-records/v1.0.1/squads-binding-evidence.json` | `payload/upgrade/squads-binding-evidence.json` | squads-binding-evidence | summary |
| upgrade-execution | `.mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/releases/2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU.json` | `payload/upgrade/upgrade-release.json` | program-upgrade-final-evidence | summary |
| final-readback | `.mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json` | `payload/upgrade/program-metadata-evidence.json` | program-metadata-evidence | summary |
| final-readback | `.mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json.sha256` | `payload/upgrade/program-metadata-evidence.sha256` | checksum-sidecar | hash_only |
| final-verification | `.mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json` | `payload/upgrade/verified-build-evidence.json` | verified-build-evidence | summary |
| final-verification | `.mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json.sha256` | `payload/upgrade/verified-build-evidence.sha256` | checksum-sidecar | hash_only |

## Cryptographic controls

- Hash algorithm: SHA-256.
- Signature algorithm: Ed25519.
- Signature domain: `chancery:deployment-release-batch`.
- Canonical manifest ordering: lexicographic by retained path.
- Path control: workspace-contained regular files only; symbolic links and traversal are rejected.
- Chain control: every program-upgrade batch must bind the preceding manifest and attestation hashes.

## Verification procedure

Run `yarn mainnet:batch:verify` from the retained source tree with the reviewed runtime configuration. A valid result requires the plan identity, previous-batch linkage, all file hashes and sizes, the artefact root, deployer signature, typed record schemas, and PDF presence to agree exactly.
