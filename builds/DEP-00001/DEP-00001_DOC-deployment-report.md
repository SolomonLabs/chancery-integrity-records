# `DEP-00001` Chancery Mainnet Deployment and Release Evidence Report

**Status:** Final

**Owner:** Sole Tech Business Ltd.

**Applies to:** ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz on mainnet-beta

**Related:** Initial deployment batch

---

## Executive statement

This record is the canonical provenance envelope for Chancery initial deployment sequence 1. It binds the reviewed source release, the exact SBF and supporting assurance artefacts, the complete deployment and authority-handoff evidence chain, the record schema used to type the evidence, the report-generation toolkit, and the final PDF packet.

The detached Ed25519 attestation is made by the expected deployer public key `Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d`. The private key is never copied into this record. Verification recomputes every retained file digest, the deterministic artefact root, and the deployer signature.

## Release identity

| Field | Value |
|---|---|
| Batch | `DEP-00001` |
| Kind | initial_deployment |
| Sequence | 1 |
| Network | mainnet / mainnet-beta |
| Program ID | `ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz` |
| Source release | `v1.0.0` |
| Source revision | `84a4669bca5e0071bab61e7fb3c7a3d8f84c2625` |
| Final execution evidence | `.mainnet/final-deployment-evidence.json` |
| Previous batch | None - initial deployment |
| Finalized | 2026-08-06T18:15:18.365Z |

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
| preflight | `.mainnet/deployment-batch-preparation.json` | `payload/deployment/deployment-batch-preparation.json` | deployment-batch-preparation | full |
| preflight | `.mainnet/deployment-batch-preparation.json.sha256` | `payload/deployment/deployment-batch-preparation.sha256` | checksum-sidecar | hash_only |
| release | `.release/source-provenance.json` | `payload/release/source-provenance.json` | source-provenance | full |
| release | `artifacts/release-test-receipt.json` | `payload/release/release-test-receipt.json` | release-test-receipt | full |
| release | `artifacts/release-test-receipt.sha256` | `payload/release/release-test-receipt.sha256` | checksum-sidecar | hash_only |
| release | `artifacts/release-evidence.json` | `payload/release/release-evidence.json` | release-evidence | full |
| release | `artifacts/release-evidence.sha256` | `payload/release/release-evidence.sha256` | checksum-sidecar | hash_only |
| release | `artifacts/release-artifact-attestation.json` | `payload/release/release-artifact-attestation.json` | release-artifact-attestation | hash_only |
| release | `artifacts/release-artifact-attestation.sha256` | `payload/release/release-artifact-attestation.sha256` | checksum-sidecar | full |
| release | `artifacts/sbf-artifact.json` | `payload/release/sbf-artifact.json` | sbf-artifact-manifest | full |
| release | `target/deploy/chancery.so` | `payload/release/chancery.so` | solana-sbf-elf | hash_only |
| assurance | `artifacts/formal-verification-evidence.json` | `payload/assurance/formal-verification-evidence.json` | formal-verification-evidence | full |
| assurance | `artifacts/formal-verification-evidence.sha256` | `payload/assurance/formal-verification-evidence.sha256` | checksum-sidecar | hash_only |
| assurance | `artifacts/qed-readiness.json` | `payload/assurance/qed-readiness.json` | formal-readiness-receipt | full |
| assurance | `artifacts/qed-readiness.sha256` | `payload/assurance/qed-readiness.sha256` | checksum-sidecar | hash_only |
| assurance | `artifacts/release-readiness.json` | `payload/assurance/release-readiness.json` | release-readiness | full |
| assurance | `artifacts/generated-artifacts.sha256.json` | `payload/assurance/generated-artifacts.sha256.json` | generated-artifact-digests | summary |
| release | `programs/chancery/idl/idl.json` | `payload/interface/idl.json` | canonical-program-idl | summary |
| assurance | `audits/PROVENANCE.json` | `payload/audit/PROVENANCE.json` | audit-provenance | full |
| assurance | `audits/REMEDIATION_LEDGER.json` | `payload/audit/REMEDIATION_LEDGER.json` | audit-remediation-ledger | summary |
| assurance | `audits/MANIFEST.sha256` | `payload/audit/MANIFEST.sha256` | audit-manifest | summary |
| deployment-plan | `.mainnet/plan.json` | `payload/deployment/bootstrap-plan.json` | mainnet-bootstrap-plan | full |
| deployment-plan | `.mainnet/plan.json.sha256` | `payload/deployment/bootstrap-plan.sha256` | checksum-sidecar | hash_only |
| deployment-plan | `.mainnet/activation-plan.json` | `payload/deployment/activation-plan.json` | mainnet-activation-plan | full |
| deployment-plan | `.mainnet/activation-plan.json.sha256` | `payload/deployment/activation-plan.sha256` | checksum-sidecar | hash_only |
| preflight | `.mainnet/preflight-evidence.json` | `payload/deployment/preflight-evidence.json` | mainnet-preflight-evidence | full |
| preflight | `.mainnet/preflight-evidence.json.sha256` | `payload/deployment/preflight-evidence.sha256` | checksum-sidecar | hash_only |
| deployment-plan | `.mainnet/inert-binary-deployment-approval.json` | `payload/deployment/inert-binary-deployment-approval.json` | inert-binary-deployment-approval | summary |
| deployment-plan | `.mainnet/inert-binary-deployment-approval.json.sha256` | `payload/deployment/inert-binary-deployment-approval.sha256` | checksum-sidecar | hash_only |
| inert-deployment | `.mainnet/inert-binary-deployment-evidence.json` | `payload/deployment/inert-binary-deployment-evidence.json` | inert-binary-deployment-evidence | summary |
| inert-deployment | `.mainnet/inert-binary-deployment-evidence.json.sha256` | `payload/deployment/inert-binary-deployment-evidence.sha256` | checksum-sidecar | hash_only |
| inert-deployment | `.mainnet/pmp-inert-deployment-evidence.json` | `payload/deployment/pmp-inert-deployment-evidence.json` | inert-program-metadata-evidence | summary |
| inert-deployment | `.mainnet/pmp-inert-deployment-evidence.json.sha256` | `payload/deployment/pmp-inert-deployment-evidence.sha256` | checksum-sidecar | hash_only |
| inert-deployment | `.mainnet/ceremony-lookup-table.json` | `payload/deployment/ceremony-lookup-table.json` | ceremony-lookup-table-manifest | summary |
| inert-deployment | `.mainnet/ceremony-lookup-table.json.sha256` | `payload/deployment/ceremony-lookup-table.sha256` | checksum-sidecar | hash_only |
| inert-deployment | `.mainnet/ceremony-lookup-table.json.journal.json` | `payload/deployment/ceremony-lookup-table-journal.json` | ceremony-lookup-table-journal | summary |
| inert-deployment | `.mainnet/ceremony-lookup-table.json.journal.json.sha256` | `payload/deployment/ceremony-lookup-table-journal.sha256` | checksum-sidecar | hash_only |
| bootstrap | `.mainnet/pmp-evidence.json` | `payload/deployment/pmp-evidence.json` | program-metadata-evidence | full |
| bootstrap | `.mainnet/pmp-evidence.json.sha256` | `payload/deployment/pmp-evidence.sha256` | checksum-sidecar | hash_only |
| bootstrap | `.mainnet/bootstrap-evidence.json` | `payload/deployment/bootstrap-evidence.json` | bootstrap-evidence | full |
| bootstrap | `.mainnet/bootstrap-evidence.json.sha256` | `payload/deployment/bootstrap-evidence.sha256` | checksum-sidecar | hash_only |
| activation | `.mainnet/activation-preflight-evidence.json` | `payload/deployment/activation-preflight-evidence.json` | activation-preflight-evidence | full |
| activation | `.mainnet/activation-preflight-evidence.json.sha256` | `payload/deployment/activation-preflight-evidence.sha256` | checksum-sidecar | hash_only |
| activation | `.mainnet/activation-approval.json` | `payload/deployment/activation-approval.json` | activation-gate-approval | summary |
| activation | `.mainnet/activation-approval.json.sha256` | `payload/deployment/activation-approval.sha256` | checksum-sidecar | hash_only |
| activation | `.mainnet/activation-preparation-evidence.json` | `payload/deployment/activation-preparation-evidence.json` | activation-preparation-evidence | full |
| activation | `.mainnet/activation-preparation-evidence.json.sha256` | `payload/deployment/activation-preparation-evidence.sha256` | checksum-sidecar | hash_only |
| canary | `.mainnet/canary-approval.json` | `payload/deployment/canary-approval.json` | canary-gate-approval | summary |
| canary | `.mainnet/canary-approval.json.sha256` | `payload/deployment/canary-approval.sha256` | checksum-sidecar | hash_only |
| canary | `.mainnet/canary-transaction-journal.json` | `payload/deployment/canary-transaction-journal.json` | canary-transaction-journal | summary |
| canary | `.mainnet/canary-transaction-journal.json.sha256` | `payload/deployment/canary-transaction-journal.sha256` | checksum-sidecar | hash_only |
| canary | `.mainnet/canary-execution-evidence.json` | `payload/deployment/canary-execution-evidence.json` | canary-execution-evidence | full |
| canary | `.mainnet/canary-execution-evidence.json.sha256` | `payload/deployment/canary-execution-evidence.sha256` | checksum-sidecar | hash_only |
| canary | `.mainnet/canary-independent-verification-evidence.json` | `payload/deployment/canary-independent-verification-evidence.json` | canary-independent-verification-evidence | summary |
| canary | `.mainnet/canary-independent-verification-evidence.json.sha256` | `payload/deployment/canary-independent-verification-evidence.sha256` | checksum-sidecar | hash_only |
| activation | `.mainnet/mainnet-activation-evidence.json` | `payload/deployment/mainnet-activation-evidence.json` | activation-verification-evidence | full |
| activation | `.mainnet/mainnet-activation-evidence.json.sha256` | `payload/deployment/mainnet-activation-evidence.sha256` | checksum-sidecar | hash_only |
| authority-handoff | `.mainnet/authority-handoff-approval.json` | `payload/deployment/authority-handoff-approval.json` | authority-handoff-approval | full |
| authority-handoff | `.mainnet/authority-handoff-approval.json.sha256` | `payload/deployment/authority-handoff-approval.sha256` | checksum-sidecar | hash_only |
| authority-handoff | `.mainnet/authority-ceremony-progress.json` | `payload/deployment/authority-ceremony-progress.json` | authority-ceremony-progress | full |
| authority-handoff | `.mainnet/authority-ceremony-progress.json.sha256` | `payload/deployment/authority-ceremony-progress.sha256` | checksum-sidecar | hash_only |
| authority-handoff | `.mainnet/authority-ceremony.json` | `payload/deployment/authority-ceremony.json` | authority-ceremony-evidence | full |
| authority-handoff | `.mainnet/authority-ceremony.json.sha256` | `payload/deployment/authority-ceremony.sha256` | checksum-sidecar | hash_only |
| authority-handoff | `.mainnet/programdata-handoff-approval.json` | `payload/deployment/programdata-handoff-approval.json` | programdata-handoff-approval | summary |
| authority-handoff | `.mainnet/programdata-handoff-approval.json.sha256` | `payload/deployment/programdata-handoff-approval.sha256` | checksum-sidecar | hash_only |
| authority-handoff | `.mainnet/program-upgrade-authority-control-proof.json` | `payload/deployment/program-upgrade-authority-control-proof.json` | programdata-control-proof | summary |
| authority-handoff | `.mainnet/program-upgrade-authority-control-proof.json.sha256` | `payload/deployment/program-upgrade-authority-control-proof.sha256` | checksum-sidecar | hash_only |
| authority-handoff | `.mainnet/program-upgrade-authority.json` | `payload/deployment/program-upgrade-authority.json` | programdata-authority-evidence | full |
| authority-handoff | `.mainnet/program-upgrade-authority.json.sha256` | `payload/deployment/program-upgrade-authority.sha256` | checksum-sidecar | hash_only |
| final-verification | `.mainnet/pmp-final-evidence.json` | `payload/deployment/pmp-final-evidence.json` | final-program-metadata-evidence | full |
| final-verification | `.mainnet/pmp-final-evidence.json.sha256` | `payload/deployment/pmp-final-evidence.sha256` | checksum-sidecar | hash_only |
| final-verification | `.mainnet/multisig-finalization-evidence.json` | `payload/deployment/multisig-finalization-evidence.json` | multisig-finalization-evidence | full |
| final-verification | `.mainnet/multisig-finalization-evidence.json.sha256` | `payload/deployment/multisig-finalization-evidence.sha256` | checksum-sidecar | hash_only |
| final-verification | `.mainnet/final-deployment-evidence.json` | `payload/deployment/final-deployment-evidence.json` | final-deployment-evidence | full |
| final-verification | `.mainnet/final-deployment-evidence.json.sha256` | `payload/deployment/final-deployment-evidence.sha256` | checksum-sidecar | hash_only |
| final-verification | `.mainnet/chancery-deployment.json` | `payload/deployment/chancery-deployment.json` | deployment-manifest | full |

## Cryptographic controls

- Hash algorithm: SHA-256.
- Signature algorithm: Ed25519.
- Signature domain: `chancery:deployment-release-batch`.
- Canonical manifest ordering: lexicographic by retained path.
- Path control: workspace-contained regular files only; symbolic links and traversal are rejected.
- Chain control: every program-upgrade batch must bind the preceding manifest and attestation hashes.

## Verification procedure

Run `yarn mainnet:batch:verify` from the retained source tree with the reviewed runtime configuration. A valid result requires the plan identity, previous-batch linkage, all file hashes and sizes, the artefact root, deployer signature, typed record schemas, and PDF presence to agree exactly.
