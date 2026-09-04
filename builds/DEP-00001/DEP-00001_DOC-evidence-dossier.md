# `DEP-00001` Detailed Evidence Dossier

**Status:** Final

**Owner:** Sole Tech Business Ltd.

**Applies to:** ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz on mainnet-beta

**Related:** Initial deployment batch

---

## Evidence dossier scope

This dossier expands the retained release and deployment evidence into a human-readable evidence record. It does not replace the source files. Every value below is derived from the exact retained bytes identified by path, size, and SHA-256 in the signed batch.

The per-binding report policy is explicit:

- **full** reproduces every structured scalar for an explicitly allowlisted typed JSON artifact class, including JSON artifacts admitted to that allowlist by the checksum-bound deployment batch plan. Untyped text is never reproduced in full.
- **summary** reproduces a bounded structural preview. Transactions and actions are authoritative only when a registered typed adapter validates their schema and semantic encoding.
- **hash_only** records identity, size, media type, and digest without decoding the payload; canonical checksum sidecars display only their already-validated tuple.

Every decoded file is size-bounded before reading, JSON parsing is depth-bounded and duplicate-key rejecting, scalar/object/array counts are capped, and Markdown output is escaped. The schema-visible disclosure policy remains typed-artifact-allowlist; the checksum-bound deployment batch plan admits its full-detail JSON artifacts to that allowlist. Prohibited sensitive field names remain rejected before any content enters the report.

## Dossier totals

| Measure | Count |
|---|---|
| Retained source artifacts | 77 |
| Full-detail artifacts | 27 |
| Summary artifacts | 15 |
| Hash-only artifacts | 35 |
| Typed transactions | 6 |
| Typed actions and changes | 6 |
| Receipt-like evidence files | 30 |
| Omitted optional artifacts | 0 |

## Evidence chronology

| Stage | Artifact | Detail | Timestamp | Outcome | Source |
|---|---|---|---|---|---|
| inert-deployment | ceremony-lookup-table-journal | summary | 2026-07-28T02:18:04.634Z | $.stage=COMPLETE | .mainnet/ceremony-lookup-table.json.journal.json |
| bootstrap | program-metadata-evidence | full | 2026-07-28T02:27:48.675Z | No top-level outcome field | .mainnet/pmp-evidence.json |
| bootstrap | bootstrap-evidence | full | 2026-07-28T02:27:54.706Z | $.asset\_posture=REGISTERED\_WIND\_DOWN | .mainnet/bootstrap-evidence.json |
| activation | activation-preflight-evidence | full | 2026-07-28T02:32:12.556Z | $.current\_authority\_posture=SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES; $.monitoring\_and\_reconciliation\_ready=true; $.network\_writes\_performed=false | .mainnet/activation-preflight-evidence.json |
| assurance | release-readiness | full | 2026-07-29T00:00:00.000Z | $.runtime\_readiness=derived\_from\_checksum\_verified\_mainnet\_evidence | artifacts/release-readiness.json |
| assurance | audit-provenance | full | 2026-07-30T16:56:18.928Z | No top-level outcome field | audits/PROVENANCE.json |
| assurance | formal-readiness-receipt | full | 2026-07-30T17:11:46.782Z | $.raw\_exit\_status=2 | artifacts/qed-readiness.json |
| assurance | formal-verification-evidence | full | 2026-07-30T17:11:46.887Z | No top-level outcome field | artifacts/formal-verification-evidence.json |
| release | release-test-receipt | full | 2026-07-30T17:12:11.439Z | No top-level outcome field | artifacts/release-test-receipt.json |
| release | release-evidence | full | 2026-07-30T17:12:22.620Z | No top-level outcome field | artifacts/release-evidence.json |
| preflight | mainnet-preflight-evidence | full | 2026-07-30T17:20:02.639Z | $.collateral\_inventory\_verified=true; $.network\_writes\_performed=false | .mainnet/preflight-evidence.json |
| inert-deployment | inert-program-metadata-evidence | summary | 2026-07-30T17:23:41.750Z | No top-level outcome field | .mainnet/pmp-inert-deployment-evidence.json |
| inert-deployment | inert-binary-deployment-evidence | summary | 2026-07-30T17:23:51.338Z | No top-level outcome field | .mainnet/inert-binary-deployment-evidence.json |
| activation | activation-preparation-evidence | full | 2026-07-30T17:59:14.357Z | $.stage=POLICIES\_AND\_ACTIVATION\_CHANGES\_APPLIED | .mainnet/activation-preparation-evidence.json |
| canary | canary-transaction-journal | summary | 2026-07-30T18:07:31.003Z | $.stage=COMPLETE | .mainnet/canary-transaction-journal.json |
| canary | canary-execution-evidence | full | 2026-07-30T18:07:34.006Z | $.performed=true; $.reconciliation=CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED | .mainnet/canary-execution-evidence.json |
| canary | canary-independent-verification-evidence | summary | 2026-07-30T18:16:29.998Z | $.performed=true; $.reconciliation=CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED | .mainnet/canary-independent-verification-evidence.json |
| activation | activation-verification-evidence | full | 2026-07-30T18:16:36.313Z | $.current\_authority\_posture=SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES; $.monitoring\_and\_reconciliation\_ready=true; $.reserve\_outflow\_posture=DISABLED\_CANARY; $.asset\_posture=CANARY\_ACTIVE | .mainnet/mainnet-activation-evidence.json |
| authority-handoff | authority-ceremony-progress | full | 2026-08-06T14:03:34.876Z | $.stage=NON\_GOVERNANCE\_FINAL\_GOVERNANCE\_PENDING | .mainnet/authority-ceremony-progress.json |
| authority-handoff | authority-ceremony-evidence | full | 2026-08-06T14:10:53.446Z | No top-level outcome field | .mainnet/authority-ceremony.json |
| final-verification | final-program-metadata-evidence | full | 2026-08-06T18:13:10.149Z | No top-level outcome field | .mainnet/pmp-final-evidence.json |
| final-verification | final-deployment-evidence | full | 2026-08-06T18:15:07.658Z | $.reserve\_outflow\_posture=DISABLED\_CANARY; $.asset\_posture=CANARY\_ACTIVE; $.production\_runtime\_readiness=EVIDENCED | .mainnet/final-deployment-evidence.json |
| activation | activation-gate-approval | summary | Not recorded | $.stage=ACTIVATION; $.approved=true | .mainnet/activation-approval.json |
| activation | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/activation-approval.json.sha256 |
| activation | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/activation-preflight-evidence.json.sha256 |
| activation | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/activation-preparation-evidence.json.sha256 |
| activation | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/mainnet-activation-evidence.json.sha256 |
| assurance | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/formal-verification-evidence.sha256 |
| assurance | generated-artifact-digests | summary | Not recorded | No top-level outcome field | artifacts/generated-artifacts.sha256.json |
| assurance | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/qed-readiness.sha256 |
| assurance | audit-manifest | summary | Not recorded | No top-level outcome field | audits/MANIFEST.sha256 |
| assurance | audit-remediation-ledger | summary | Not recorded | No top-level outcome field | audits/REMEDIATION\_LEDGER.json |
| authority-handoff | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/authority-ceremony-progress.json.sha256 |
| authority-handoff | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/authority-ceremony.json.sha256 |
| authority-handoff | authority-handoff-approval | full | Not recorded | $.approved=true | .mainnet/authority-handoff-approval.json |
| authority-handoff | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/authority-handoff-approval.json.sha256 |
| authority-handoff | programdata-control-proof | summary | Not recorded | No top-level outcome field | .mainnet/program-upgrade-authority-control-proof.json |
| authority-handoff | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/program-upgrade-authority-control-proof.json.sha256 |
| authority-handoff | programdata-authority-evidence | full | Not recorded | No top-level outcome field | .mainnet/program-upgrade-authority.json |
| authority-handoff | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/program-upgrade-authority.json.sha256 |
| authority-handoff | programdata-handoff-approval | summary | Not recorded | $.stage=PROGRAMDATA\_HANDOFF; $.approved=true | .mainnet/programdata-handoff-approval.json |
| authority-handoff | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/programdata-handoff-approval.json.sha256 |
| batch-plan | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/deployment-batch-plan.json.sha256 |
| bootstrap | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/bootstrap-evidence.json.sha256 |
| bootstrap | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/pmp-evidence.json.sha256 |
| canary | canary-gate-approval | summary | Not recorded | $.stage=CANARY; $.approved=true | .mainnet/canary-approval.json |
| canary | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/canary-approval.json.sha256 |
| canary | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/canary-execution-evidence.json.sha256 |
| canary | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/canary-independent-verification-evidence.json.sha256 |
| canary | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/canary-transaction-journal.json.sha256 |
| deployment-plan | mainnet-activation-plan | full | Not recorded | No top-level outcome field | .mainnet/activation-plan.json |
| deployment-plan | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/activation-plan.json.sha256 |
| deployment-plan | inert-binary-deployment-approval | summary | Not recorded | $.stage=INERT\_BINARY\_DEPLOYMENT; $.approved=true | .mainnet/inert-binary-deployment-approval.json |
| deployment-plan | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/inert-binary-deployment-approval.json.sha256 |
| deployment-plan | mainnet-bootstrap-plan | full | Not recorded | No top-level outcome field | .mainnet/plan.json |
| deployment-plan | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/plan.json.sha256 |
| final-verification | deployment-manifest | full | Not recorded | $.phase=deployed | .mainnet/chancery-deployment.json |
| final-verification | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/final-deployment-evidence.json.sha256 |
| final-verification | multisig-finalization-evidence | full | Not recorded | No top-level outcome field | .mainnet/multisig-finalization-evidence.json |
| final-verification | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/multisig-finalization-evidence.json.sha256 |
| final-verification | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/pmp-final-evidence.json.sha256 |
| inert-deployment | ceremony-lookup-table-manifest | summary | Not recorded | No top-level outcome field | .mainnet/ceremony-lookup-table.json |
| inert-deployment | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/ceremony-lookup-table.json.journal.json.sha256 |
| inert-deployment | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/ceremony-lookup-table.json.sha256 |
| inert-deployment | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/inert-binary-deployment-evidence.json.sha256 |
| inert-deployment | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/pmp-inert-deployment-evidence.json.sha256 |
| preflight | deployment-batch-preparation | full | Not recorded | $.network\_writes\_performed=false | .mainnet/deployment-batch-preparation.json |
| preflight | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/deployment-batch-preparation.json.sha256 |
| preflight | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/preflight-evidence.json.sha256 |
| release | source-provenance | full | Not recorded | No top-level outcome field | .release/source-provenance.json |
| release | release-artifact-attestation | hash\_only | Not recorded | No top-level outcome field | artifacts/release-artifact-attestation.json |
| release | checksum-sidecar | full | Not recorded | No top-level outcome field | artifacts/release-artifact-attestation.sha256 |
| release | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/release-evidence.sha256 |
| release | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/release-test-receipt.sha256 |
| release | sbf-artifact-manifest | full | Not recorded | No top-level outcome field | artifacts/sbf-artifact.json |
| release | canonical-program-idl | summary | Not recorded | No top-level outcome field | programs/chancery/idl/idl.json |
| release | solana-sbf-elf | hash\_only | Not recorded | No top-level outcome field | target/deploy/chancery.so |

## Transaction register

| Action | Signature | Slot | Block time | Status | Program ID | Evidence file |
|---|---|---|---|---|---|---|
| Canary mint | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe | 436200007 | 2026-07-30T18:07:34.006Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-execution-evidence.json |
| Canary redeem | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk | 436200007 | 2026-07-30T18:07:34.006Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-execution-evidence.json |
| Verified canary mint | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe | 436201295 | 2026-07-30T18:16:36.313Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| Verified canary redeem | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk | 436201295 | 2026-07-30T18:16:36.313Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| ProgramData authority transfer | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ | 437599012 | 2026-08-06T14:18:59.790Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/program-upgrade-authority.json |
| ProgramData authority transfer readback | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ | 437599012 | 2026-08-06T18:15:07.658Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/final-deployment-evidence.json |

## Transaction details

### Transaction 1: Canary mint

| Field | Value |
|---|---|
| Label | Canary mint |
| Signature | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe |
| Slot | 436200007 |
| Block time | 2026-07-30T18:07:34.006Z |
| Status | Not separately recorded |
| Program ID | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-execution-evidence.json |
| JSON path | $.mint\_transaction |

#### Recorded transaction context

| JSON path | Type | Value |
|---|---|---|
| $.mint\_transaction.wire\_sha256 | string | 8f144636dd9d528c7a0725fef3fbeb1b52535bd72bb2b43119787838c2c5d363 |
| $.mint\_transaction.message\_sha256 | string | 3ed60dfd7ad676ff18b9766bce4ad7780d2312c237d41f8d29f975897be26ce9 |
| $.mint\_transaction.wire\_length | number | 461 |

### Transaction 2: Canary redeem

| Field | Value |
|---|---|
| Label | Canary redeem |
| Signature | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk |
| Slot | 436200007 |
| Block time | 2026-07-30T18:07:34.006Z |
| Status | Not separately recorded |
| Program ID | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-execution-evidence.json |
| JSON path | $.redeem\_transaction |

#### Recorded transaction context

| JSON path | Type | Value |
|---|---|---|
| $.redeem\_transaction.wire\_sha256 | string | 43f67012b6100f563a00ff1e164a47b703ace2691618a3733ac35d85c4d71348 |
| $.redeem\_transaction.message\_sha256 | string | c846d7178ba73b532572d1329a5da3c2ada1e57305f6becc460debd87f7c8e6f |
| $.redeem\_transaction.wire\_length | number | 461 |

### Transaction 3: Verified canary mint

| Field | Value |
|---|---|
| Label | Verified canary mint |
| Signature | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe |
| Slot | 436201295 |
| Block time | 2026-07-30T18:16:36.313Z |
| Status | Not separately recorded |
| Program ID | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| JSON path | $ |

#### Recorded transaction context

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-07-30T18:16:36.313Z |
| $.verified\_at\_slot | string | 436201295 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.activation\_preflight\_evidence\_sha256 | string | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.activation\_approval\_sha256 | string | aef490a778f824fb39d89a5b672d40705deb002aa2b98a503fbd242363e9c62e |
| $.activation\_approval\_file\_sha256 | string | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |
| $.canary\_approval\_sha256 | string | 13d5151fb9b5b70b43ccc9f5cee5791e3a2f8047719a17dd53406ecb5a554046 |
| $.canary\_approval\_file\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.current\_authority\_posture | string | SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES |
| $.current\_program\_upgrade\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.monitoring\_and\_reconciliation\_ready | boolean | true |
| $.issued\_token\_ready\_for\_settlement | boolean | true |
| $.max\_extension\_observation\_age\_slots | string | 0 |
| $.global\_pause | string | CLEAR |
| $.cross\_chain | string | DISABLED |
| $.canary\_active\_collateral\_assets | number | 1 |
| $.reserve\_outflow\_posture | string | DISABLED\_CANARY |
| $.asset\_posture | string | CANARY\_ACTIVE |

### Transaction 4: Verified canary redeem

| Field | Value |
|---|---|
| Label | Verified canary redeem |
| Signature | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk |
| Slot | 436201295 |
| Block time | 2026-07-30T18:16:36.313Z |
| Status | Not separately recorded |
| Program ID | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| JSON path | $ |

#### Recorded transaction context

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-07-30T18:16:36.313Z |
| $.verified\_at\_slot | string | 436201295 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.activation\_preflight\_evidence\_sha256 | string | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.activation\_approval\_sha256 | string | aef490a778f824fb39d89a5b672d40705deb002aa2b98a503fbd242363e9c62e |
| $.activation\_approval\_file\_sha256 | string | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |
| $.canary\_approval\_sha256 | string | 13d5151fb9b5b70b43ccc9f5cee5791e3a2f8047719a17dd53406ecb5a554046 |
| $.canary\_approval\_file\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.current\_authority\_posture | string | SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES |
| $.current\_program\_upgrade\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.monitoring\_and\_reconciliation\_ready | boolean | true |
| $.issued\_token\_ready\_for\_settlement | boolean | true |
| $.max\_extension\_observation\_age\_slots | string | 0 |
| $.global\_pause | string | CLEAR |
| $.cross\_chain | string | DISABLED |
| $.canary\_active\_collateral\_assets | number | 1 |
| $.reserve\_outflow\_posture | string | DISABLED\_CANARY |
| $.asset\_posture | string | CANARY\_ACTIVE |

### Transaction 5: ProgramData authority transfer

| Field | Value |
|---|---|
| Label | ProgramData authority transfer |
| Signature | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ |
| Slot | 437599012 |
| Block time | 2026-08-06T14:18:59.790Z |
| Status | Not separately recorded |
| Program ID | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/program-upgrade-authority.json |
| JSON path | $ |

#### Recorded transaction context

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.transferred\_at\_utc | string | 2026-08-06T14:18:59.790Z |
| $.transferred\_at\_slot | string | 437599012 |
| $.transferred\_after\_authority\_ceremony | boolean | true |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.previous\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.final\_authority | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.fee\_payer | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.sbf\_manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.release\_test\_receipt\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_evidence\_sha256 | string | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| $.authority\_handoff\_approval\_sha256 | string | 43dc1a91d8935a2c3cb82a0ccdc5fa938591041827d95a04aedd2e38721c1f41 |
| $.authority\_handoff\_approval\_file\_sha256 | string | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |
| $.programdata\_handoff\_approval\_sha256 | string | fc8ab5a854ec12e7dc31a924f0d000c3acf25c0c945f83422070e1ea02bab60d |
| $.programdata\_handoff\_approval\_file\_sha256 | string | f3525a890bc71ee0d1cc81647f4287ea920df95a57dd1db19bb7b7ea29d837fd |
| $.governance\_last\_progress\_sha256 | string | 315f6d675b6b1b10639c7cfd132fe269f45f0a276163439e64b09c63d7479a91 |
| $.authority\_ceremony\_sha256 | string | 3d5b40b43cfef9415446fc9e28d5106f57a769aeecedfa1b400b061a578e7cbb |

### Transaction 6: ProgramData authority transfer readback

| Field | Value |
|---|---|
| Label | ProgramData authority transfer readback |
| Signature | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ |
| Slot | 437599012 |
| Block time | 2026-08-06T18:15:07.658Z |
| Status | Not separately recorded |
| Program ID | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/final-deployment-evidence.json |
| JSON path | $ |

#### Recorded transaction context

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.verified\_at | string | 2026-08-06T18:15:07.658Z |
| $.verified\_at\_slot | string | 437632594 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.live\_elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.live\_upgrade\_authority | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.sbf\_manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.release\_test\_receipt\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.final\_state\_digest | string | f998dc9c3256029e4ec818df611026a22b42b1a6c38b49f3cbb6f7e30e7b2322 |
| $.final\_state\_account\_count | number | 25 |
| $.bootstrap\_pmp\_evidence\_sha256 | string | bf173fee1cd6ebd193fa82f2150b00be79a25926a336894526987fbdbf73cb94 |
| $.final\_pmp\_evidence\_sha256 | string | 90b36b28c5049cb433cf972f26915a0a31aac233100f783eae43f921f196db9e |
| $.inert\_binary\_deployment\_approval\_sha256 | string | 4f23fd8265cb116c6fec19c9ef1e23ee206599d8aeada4201898ac5018d57724 |
| $.inert\_binary\_deployment\_approval\_file\_sha256 | string | b9e81a8d0bc93e2f5af9b4c83cbc7779cabc988c1f068eaab2685cd3770e83a3 |
| $.inert\_binary\_deployment\_evidence\_sha256 | string | 68a0ca969f2228582437f281b9d1073a9be989ab7a47f0b6538c1c0bb7bc78c0 |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.activation\_preflight\_evidence\_sha256 | string | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |

## Action and change register

| Action | Kind | Status | Target | Authority | Change ID | Evidence file |
|---|---|---|---|---|---|---|
| register USDC reserve destination | 6 | CONSUMED | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg | Not recorded | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.json |
| grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP | 5 | CONSUMED | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 | Not recorded | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.json |
| activate USDC canary AssetConfig | 17 | CONSUMED | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ | Not recorded | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.json |
| register USDC reserve destination | Not recorded | CONSUMED | 52TpQFnzy6kBUyZTwbdLwGLhD7Mo7mpnN6XYXtT2WJW1 | Not recorded | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP | Not recorded | CONSUMED | Eb1AyYPAFeBWcZBKy4wTDtTZ83YbbZgvcWgvuMRG4f8f | Not recorded | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| activate USDC canary AssetConfig | Not recorded | CONSUMED | 5XdHssreHRC8wfuh4e9WTgcbSEWLtFDpPiPW64uLma3a | Not recorded | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |

## Action and change details

### Action 1: register USDC reserve destination

| Field | Value |
|---|---|
| Label | register USDC reserve destination |
| Kind | 6 |
| Status | CONSUMED |
| Target | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| Authority | Not recorded |
| Change ID | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.json |
| JSON path | $.pending\_changes[0] |

#### Recorded action context

| JSON path | Type | Value |
|---|---|---|
| $.pending\_changes[0].description | string | register USDC reserve destination |
| $.pending\_changes[0].address | string | 52TpQFnzy6kBUyZTwbdLwGLhD7Mo7mpnN6XYXtT2WJW1 |
| $.pending\_changes[0].change\_id | string | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| $.pending\_changes[0].change\_kind | number | 6 |
| $.pending\_changes[0].risk\_class | number | 4 |
| $.pending\_changes[0].target\_account | string | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| $.pending\_changes[0].old\_value\_hash | string | 67fac504065cf258847ad103bd62def0f8ae9b51d953a943ea5db362f3a6aba8 |
| $.pending\_changes[0].new\_value\_hash | string | 31867a818daddd52d32873cf5bdd513c464085e2faae5377da56f05032952abd |
| $.pending\_changes[0].proposer\_nonce | string | 1001 |
| $.pending\_changes[0].executable\_after\_unix\_timestamp | string | 0 |
| $.pending\_changes[0].expires\_at\_unix\_timestamp | string | 0 |
| $.pending\_changes[0].status | string | CONSUMED |

### Action 2: grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP

| Field | Value |
|---|---|
| Label | grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| Kind | 5 |
| Status | CONSUMED |
| Target | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| Authority | Not recorded |
| Change ID | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.json |
| JSON path | $.pending\_changes[1] |

#### Recorded action context

| JSON path | Type | Value |
|---|---|---|
| $.pending\_changes[1].description | string | grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.pending\_changes[1].address | string | Eb1AyYPAFeBWcZBKy4wTDtTZ83YbbZgvcWgvuMRG4f8f |
| $.pending\_changes[1].change\_id | string | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| $.pending\_changes[1].change\_kind | number | 5 |
| $.pending\_changes[1].risk\_class | number | 2 |
| $.pending\_changes[1].target\_account | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.pending\_changes[1].old\_value\_hash | string | e9c98d4eaae6bca4019c8f004c7177e6f89bf934f0fcb8c9407bc09f8cf8be78 |
| $.pending\_changes[1].new\_value\_hash | string | de5cc7e28648cd87abe63ba88ab5146fd59d05d0277f2a397b279c69797f2d57 |
| $.pending\_changes[1].proposer\_nonce | string | 1002 |
| $.pending\_changes[1].executable\_after\_unix\_timestamp | string | 0 |
| $.pending\_changes[1].expires\_at\_unix\_timestamp | string | 0 |
| $.pending\_changes[1].status | string | CONSUMED |

### Action 3: activate USDC canary AssetConfig

| Field | Value |
|---|---|
| Label | activate USDC canary AssetConfig |
| Kind | 17 |
| Status | CONSUMED |
| Target | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| Authority | Not recorded |
| Change ID | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.json |
| JSON path | $.pending\_changes[2] |

#### Recorded action context

| JSON path | Type | Value |
|---|---|---|
| $.pending\_changes[2].description | string | activate USDC canary AssetConfig |
| $.pending\_changes[2].address | string | 5XdHssreHRC8wfuh4e9WTgcbSEWLtFDpPiPW64uLma3a |
| $.pending\_changes[2].change\_id | string | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |
| $.pending\_changes[2].change\_kind | number | 17 |
| $.pending\_changes[2].risk\_class | number | 2 |
| $.pending\_changes[2].target\_account | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.pending\_changes[2].old\_value\_hash | string | 542a10e7ad02f53b48ef8a9d33914f89f9ba373b67c34ce0b2a469f3454910c1 |
| $.pending\_changes[2].new\_value\_hash | string | dc6e1bc98b4fab98e8048cef176cebf69b62e866568520b78b37826774bb5b6b |
| $.pending\_changes[2].proposer\_nonce | string | 1101 |
| $.pending\_changes[2].executable\_after\_unix\_timestamp | string | 0 |
| $.pending\_changes[2].expires\_at\_unix\_timestamp | string | 0 |
| $.pending\_changes[2].status | string | CONSUMED |

### Action 4: register USDC reserve destination

| Field | Value |
|---|---|
| Label | register USDC reserve destination |
| Kind | Not recorded |
| Status | CONSUMED |
| Target | 52TpQFnzy6kBUyZTwbdLwGLhD7Mo7mpnN6XYXtT2WJW1 |
| Authority | Not recorded |
| Change ID | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| JSON path | $.pending\_changes[0] |

#### Recorded action context

| JSON path | Type | Value |
|---|---|---|
| $.pending\_changes[0].address | string | 52TpQFnzy6kBUyZTwbdLwGLhD7Mo7mpnN6XYXtT2WJW1 |
| $.pending\_changes[0].description | string | register USDC reserve destination |
| $.pending\_changes[0].change\_id | string | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| $.pending\_changes[0].status | string | CONSUMED |

### Action 5: grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP

| Field | Value |
|---|---|
| Label | grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| Kind | Not recorded |
| Status | CONSUMED |
| Target | Eb1AyYPAFeBWcZBKy4wTDtTZ83YbbZgvcWgvuMRG4f8f |
| Authority | Not recorded |
| Change ID | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| JSON path | $.pending\_changes[1] |

#### Recorded action context

| JSON path | Type | Value |
|---|---|---|
| $.pending\_changes[1].address | string | Eb1AyYPAFeBWcZBKy4wTDtTZ83YbbZgvcWgvuMRG4f8f |
| $.pending\_changes[1].description | string | grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.pending\_changes[1].change\_id | string | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| $.pending\_changes[1].status | string | CONSUMED |

### Action 6: activate USDC canary AssetConfig

| Field | Value |
|---|---|
| Label | activate USDC canary AssetConfig |
| Kind | Not recorded |
| Status | CONSUMED |
| Target | 5XdHssreHRC8wfuh4e9WTgcbSEWLtFDpPiPW64uLma3a |
| Authority | Not recorded |
| Change ID | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |
| Evidence file | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| JSON path | $.pending\_changes[2] |

#### Recorded action context

| JSON path | Type | Value |
|---|---|---|
| $.pending\_changes[2].address | string | 5XdHssreHRC8wfuh4e9WTgcbSEWLtFDpPiPW64uLma3a |
| $.pending\_changes[2].description | string | activate USDC canary AssetConfig |
| $.pending\_changes[2].change\_id | string | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |
| $.pending\_changes[2].status | string | CONSUMED |

## Receipt and verification register

| Stage | Receipt or evidence type | Schema | Version | Timestamp | Outcome | SHA-256 |
|---|---|---|---|---|---|---|
| preflight | deployment-batch-preparation | deployment-release-batch-preparation | 1 | Not recorded | $.network\_writes\_performed=false | d8bfcd5df9ef92779199f19b019b770b1a427651abf1cf7e8cbed46ece531121 |
| release | release-test-receipt | Not declared | 1 | 2026-07-30T17:12:11.439Z | No top-level outcome field | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| release | release-evidence | Not declared | 1 | 2026-07-30T17:12:22.620Z | No top-level outcome field | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| assurance | formal-verification-evidence | Not declared | 2 | 2026-07-30T17:11:46.887Z | No top-level outcome field | 718cc7fdb042b59867b8e9cf6eefad12ff18dac4ec4d6a7f56704aa9efb61a83 |
| assurance | formal-readiness-receipt | Not declared | 1 | 2026-07-30T17:11:46.782Z | $.raw\_exit\_status=2 | 0162e2f9bdb6217b9de030c4e79f3e5442c461ba6d6d85b037a735cd0d1d6232 |
| assurance | release-readiness | Not declared | 1 | 2026-07-29T00:00:00.000Z | $.runtime\_readiness=derived\_from\_checksum\_verified\_mainnet\_evidence | 53d5386fa436b03ca7e1801b797e4b70333778b862edd6279a963d3d8b63642d |
| preflight | mainnet-preflight-evidence | Not declared | 3 | 2026-07-30T17:20:02.639Z | $.collateral\_inventory\_verified=true; $.network\_writes\_performed=false | 77d73dd5be79b0ae8683f0e0c2243b3fb2ee8b412f06c3369ad9671f3c040ae6 |
| deployment-plan | inert-binary-deployment-approval | Not declared | 1 | Not recorded | $.stage=INERT\_BINARY\_DEPLOYMENT; $.approved=true | b9e81a8d0bc93e2f5af9b4c83cbc7779cabc988c1f068eaab2685cd3770e83a3 |
| inert-deployment | inert-binary-deployment-evidence | Not declared | 1 | 2026-07-30T17:23:51.338Z | No top-level outcome field | 68a0ca969f2228582437f281b9d1073a9be989ab7a47f0b6538c1c0bb7bc78c0 |
| inert-deployment | inert-program-metadata-evidence | Not declared | 1 | 2026-07-30T17:23:41.750Z | No top-level outcome field | 7a5d8ed930f86cfa5348def43f303ccde4fbef8bad1d06f0d9e6fcdf4874dc66 |
| inert-deployment | ceremony-lookup-table-manifest | Not declared | 2 | Not recorded | No top-level outcome field | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| inert-deployment | ceremony-lookup-table-journal | Not declared | 1 | 2026-07-28T02:18:04.634Z | $.stage=COMPLETE | f96cdd6b5cda3e79db35cebd5e3627869bb74f50167080c06a076ee68b11ab28 |
| bootstrap | program-metadata-evidence | Not declared | 1 | 2026-07-28T02:27:48.675Z | No top-level outcome field | bf173fee1cd6ebd193fa82f2150b00be79a25926a336894526987fbdbf73cb94 |
| bootstrap | bootstrap-evidence | Not declared | 1 | 2026-07-28T02:27:54.706Z | $.asset\_posture=REGISTERED\_WIND\_DOWN | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| activation | activation-preflight-evidence | Not declared | 1 | 2026-07-28T02:32:12.556Z | $.current\_authority\_posture=SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES; $.monitoring\_and\_reconciliation\_ready=true; $.network\_writes\_performed=false | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| activation | activation-gate-approval | Not declared | 1 | Not recorded | $.stage=ACTIVATION; $.approved=true | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |
| activation | activation-preparation-evidence | Not declared | 1 | 2026-07-30T17:59:14.357Z | $.stage=POLICIES\_AND\_ACTIVATION\_CHANGES\_APPLIED | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| canary | canary-gate-approval | Not declared | 1 | Not recorded | $.stage=CANARY; $.approved=true | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| canary | canary-transaction-journal | Not declared | 4 | 2026-07-30T18:07:31.003Z | $.stage=COMPLETE | 52a03ada2bfab05068496979b487c34bcd639bef685c12f17eecc9abfc43c276 |
| canary | canary-execution-evidence | Not declared | 3 | 2026-07-30T18:07:34.006Z | $.performed=true; $.reconciliation=CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED | 45e6d52185bbf62b70e7e9864304a48baa4b905283e4a8b1e21229603a822c49 |
| canary | canary-independent-verification-evidence | Not declared | 3 | 2026-07-30T18:16:29.998Z | $.performed=true; $.reconciliation=CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED | 2df826f575d321f809d4becfb3f75391faecd40c9a66642861136abd5ca546dc |
| activation | activation-verification-evidence | Not declared | 1 | 2026-07-30T18:16:36.313Z | $.current\_authority\_posture=SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES; $.monitoring\_and\_reconciliation\_ready=true; $.reserve\_outflow\_posture=DISABLED\_CANARY; $.asset\_posture=CANARY\_ACTIVE | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| authority-handoff | authority-handoff-approval | Not declared | 1 | Not recorded | $.approved=true | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |
| authority-handoff | authority-ceremony-progress | Not declared | 1 | 2026-08-06T14:03:34.876Z | $.stage=NON\_GOVERNANCE\_FINAL\_GOVERNANCE\_PENDING | 315f6d675b6b1b10639c7cfd132fe269f45f0a276163439e64b09c63d7479a91 |
| authority-handoff | authority-ceremony-evidence | Not declared | 3 | 2026-08-06T14:10:53.446Z | No top-level outcome field | 3d5b40b43cfef9415446fc9e28d5106f57a769aeecedfa1b400b061a578e7cbb |
| authority-handoff | programdata-handoff-approval | Not declared | 1 | Not recorded | $.stage=PROGRAMDATA\_HANDOFF; $.approved=true | f3525a890bc71ee0d1cc81647f4287ea920df95a57dd1db19bb7b7ea29d837fd |
| authority-handoff | programdata-control-proof | Not declared | 2 | Not recorded | No top-level outcome field | 2922f55a121128c5709fd1ccc1bc2a07dd90a0b5b1d41264ca836627d5af0012 |
| authority-handoff | programdata-authority-evidence | Not declared | 3 | Not recorded | No top-level outcome field | ea43737e2892c3b82d4762d5e651bedc49a563db4fd8ffc3d36942202cfbf517 |
| final-verification | final-program-metadata-evidence | Not declared | 1 | 2026-08-06T18:13:10.149Z | No top-level outcome field | 90b36b28c5049cb433cf972f26915a0a31aac233100f783eae43f921f196db9e |
| final-verification | final-deployment-evidence | Not declared | 2 | 2026-08-06T18:15:07.658Z | $.reserve\_outflow\_posture=DISABLED\_CANARY; $.asset\_posture=CANARY\_ACTIVE; $.production\_runtime\_readiness=EVIDENCED | 6fcccd19da2d763375152401f8b4d817558d567be3d64d64fc2448bfbe31891d |

## Omitted optional artifacts

No optional planned artifacts were omitted.

## Artifact-by-artifact contents

### Ceremony lookup table journal - .mainnet/ceremony-lookup-table.json.journal.json

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | ceremony-lookup-table-journal |
| Source path | .mainnet/ceremony-lookup-table.json.journal.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/ceremony-lookup-table-journal.json |
| Media type | application/json |
| Report detail | summary |
| Size | 31960 bytes |
| SHA-256 | f96cdd6b5cda3e79db35cebd5e3627869bb74f50167080c06a076ee68b11ab28 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | COMPLETE |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.revision | number | 26 |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.runtime\_config\_sha256 | string | 4854e3c010eb47683e33af655327f9e6ab436dc67893ff2596ef12be1c424127 |
| $.activation\_plan\_intent\_sha256 | string | 151a2a349d4501cd81b5cfb767e9c7181cd4b3f0dfa59eaeec73439a229375da |
| $.creation\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.fee\_payer | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.address\_inventory\_sha256 | string | 7d392dca08ea64ef9b926d1b0fffda07b1a078c2389dd958fdb2f8ae727161e3 |
| $.ordered\_addresses | array | Array (65 items) |
| $.created\_at | string | 2026-07-28T02:16:22.348Z |
| $.updated\_at | string | 2026-07-28T02:18:04.634Z |
| $.stage | string | COMPLETE |
| $.ambiguous\_reason | null | null |
| $.generations | array | Array (1 items) |


### Program metadata evidence - .mainnet/pmp-evidence.json

| Field | Value |
|---|---|
| Stage | bootstrap |
| Artifact type | program-metadata-evidence |
| Source path | .mainnet/pmp-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/pmp-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 1360 bytes |
| SHA-256 | bf173fee1cd6ebd193fa82f2150b00be79a25926a336894526987fbdbf73cb94 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-07-28T02:27:48.675Z |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.verification | string | live-refetch-bootstrap |
| $.records[0].seed | string | idl |
| $.records[0].sourcePath | string | /mnt/f/solomon-labs/labs-code/chancery-audits/programs/chancery/idl/idl.json |
| $.records[0].sourceSha256 | string | 1dad2291cb4c81c38c0285bc180ec52d18da4d5f2839521179a507c53af69729 |
| $.records[0].fetchedPath | string | /mnt/f/solomon-labs/labs-code/chancery-audits/.mainnet/pmp-idl-readback-primary-idl.json |
| $.records[0].fetchedSha256 | string | 1dad2291cb4c81c38c0285bc180ec52d18da4d5f2839521179a507c53af69729 |
| $.records[0].canonicalContentSha256 | string | 713729d677098b5c3bf0d1151d7ab206df59e869cc6f63a99651b0f4b2523e43 |
| $.records[1].seed | string | security |
| $.records[1].sourcePath | string | /mnt/f/solomon-labs/labs-code/chancery-audits/artifacts/security.json |
| $.records[1].sourceSha256 | string | a42eba39cde521f047fa443bec93fc743454b85c42c06b86d78a4095685988cf |
| $.records[1].fetchedPath | string | /mnt/f/solomon-labs/labs-code/chancery-audits/.mainnet/pmp-security-readback-primary-security.json |
| $.records[1].fetchedSha256 | string | a42eba39cde521f047fa443bec93fc743454b85c42c06b86d78a4095685988cf |
| $.records[1].canonicalContentSha256 | string | b72e5bf8b16fdb7514571b874e8a07ce5fa3c7a0a6db9f6c8b32a7df3595eae2 |


### Bootstrap evidence - .mainnet/bootstrap-evidence.json

| Field | Value |
|---|---|
| Stage | bootstrap |
| Artifact type | bootstrap-evidence |
| Source path | .mainnet/bootstrap-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/bootstrap-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 2983 bytes |
| SHA-256 | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.asset\_posture | string | REGISTERED\_WIND\_DOWN |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-07-28T02:27:54.706Z |
| $.verified\_at\_slot | string | 435657549 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.live\_elf\_sha256 | string | fc6945c8db0494b9cd3acb51938a593334d74d7a4224ad021a428da19494ecdf |
| $.live\_upgrade\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.bootstrap\_plan\_file\_sha256 | string | cbed1f6326439d520c90e12324febd654be587d200a0ce77a78d170057f80261 |
| $.inert\_binary\_deployment\_approval\_sha256 | string | ef7418b3a73fbcc0d2ae69344a8cb654b7f5d10530eff3d44a2da675ae5b1c74 |
| $.inert\_binary\_deployment\_approval\_file\_sha256 | string | 60f8236d1f15a890cc562a604fdd3f9c799cce588f4d0472ae00e83b5e54c550 |
| $.inert\_binary\_deployment\_evidence\_sha256 | string | ca5208a3c2bb1412d61ebfe1a328154ccf2cb1963807bc5107d27c61d6f76c65 |
| $.release\_evidence\_sha256 | string | f95f92859e22a51813ae6c55abfb399d4507b69d7cd85f75a4a87aeb1f32e8cb |
| $.pmp\_evidence\_sha256 | string | bf173fee1cd6ebd193fa82f2150b00be79a25926a336894526987fbdbf73cb94 |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.authority\_handoff | string | NOT\_PERFORMED |
| $.program\_upgrade\_authority\_handoff | string | NOT\_PERFORMED |
| $.cross\_chain | string | DISABLED |
| $.assets.USDv.mint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.assets.USDv.asset\_config | string | 7RRCdBB8qKciyBjTHauN6TzMEWxukPUM4QypNHy4kT9i |
| $.assets.USDv.mode | string | WIND\_DOWN |
| $.assets.USDv.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDv.transfer\_hook | string | dormant |
| $.assets.USDC.mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.assets.USDC.asset\_config | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.assets.USDC.mode | string | WIND\_DOWN |
| $.assets.USDC.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDC.transfer\_hook | string | absent |
| $.assets.USDT.mint | string | Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB |
| $.assets.USDT.asset\_config | string | 7WR3wkoQ48u5cCzFL7RyeVG86RcBBAAr6dbDrC4fkWWQ |
| $.assets.USDT.mode | string | WIND\_DOWN |
| $.assets.USDT.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDT.transfer\_hook | string | absent |
| $.assets.USDG.mint | string | 2u1tszSeqZ3qBWF3uNGPFc8TzMk2tdiwknnRMWGWjGWH |
| $.assets.USDG.asset\_config | string | 6tocYVTaHuNp1FmKuMHynyCtaEj2kF4kzEQUXgu3QuDm |
| $.assets.USDG.mode | string | WIND\_DOWN |
| $.assets.USDG.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDG.transfer\_hook | string | dormant |
| $.assets.PYUSD.mint | string | 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo |
| $.assets.PYUSD.asset\_config | string | AWb5qoz7hyaWqQk4Tj7yVyNZLGhW8RpXwG68wK7ePPPd |
| $.assets.PYUSD.mode | string | WIND\_DOWN |
| $.assets.PYUSD.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.PYUSD.transfer\_hook | string | dormant |
| $.asset\_posture | string | REGISTERED\_WIND\_DOWN |
| $.settlement\_activation | string | NOT\_PERFORMED |


### Activation preflight evidence - .mainnet/activation-preflight-evidence.json

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | activation-preflight-evidence |
| Source path | .mainnet/activation-preflight-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preflight-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 31956 bytes |
| SHA-256 | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.current\_authority\_posture | string | SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES |
| $.monitoring\_and\_reconciliation\_ready | boolean | true |
| $.network\_writes\_performed | boolean | false |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-07-28T02:32:12.556Z |
| $.verified\_at\_slot | string | 435658159 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.live\_upgrade\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.current\_authority\_posture | string | SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES |
| $.assets.USDv | string | 7RRCdBB8qKciyBjTHauN6TzMEWxukPUM4QypNHy4kT9i |
| $.assets.USDC | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.assets.USDT | string | 7WR3wkoQ48u5cCzFL7RyeVG86RcBBAAr6dbDrC4fkWWQ |
| $.assets.USDG | string | 6tocYVTaHuNp1FmKuMHynyCtaEj2kF4kzEQUXgu3QuDm |
| $.assets.PYUSD | string | AWb5qoz7hyaWqQk4Tj7yVyNZLGhW8RpXwG68wK7ePPPd |
| $.policy\_accounts["2222222222222222222222222222222222222222222222222222222222222222"] | string | HB1SZ2BJRscwF7UeyhtB8jfACb2gxNsf4J49gq6TjYy6 |
| $.policy\_accounts["3333333333333333333333333333333333333333333333333333333333333333"] | string | DePRTku1292XFaviwwhikZmuPamBioUAPamwDCimUj7b |
| $.policy\_accounts["4444444444444444444444444444444444444444444444444444444444444444"] | string | FYvZvktoDu5iyQLknf1qMSZmFHhiCpBBJ1k8AEzCEvgn |
| $.policy\_accounts["5555555555555555555555555555555555555555555555555555555555555555"] | string | EHNHJaKFrpN5nDSGeYkDsRcDVnAJ76SBZjsKdxjyxNg9 |
| $.policy\_accounts["6666666666666666666666666666666666666666666666666666666666666666"] | string | 4vCLw2brPtvQeN1huYcxmhkW1wdqnT1TYfQtoiS2XJPH |
| $.reserve\_destinations[0].asset\_symbol | string | USDC |
| $.reserve\_destinations[0].reserve\_destination | string | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| $.reserve\_destinations[0].destination\_token\_account | string | EArZ81SN2ph8FKL4X8KUS95DGHUCZsupMWZtFX1NySeq |
| $.reserve\_destinations[0].destination\_owner | string | 9TY8Wy4SMfrisMUfPK27sA4JysCdAYuNb7KAT45dCvMv |
| $.reserve\_destinations[0].squads\_v4\_vault\_role | string | treasury |
| $.reserve\_destinations[0].squads\_multisig\_address | string | AqSWejgnsyE7N32TKiaVgtqiBMxRQP5vm5bCDkejaePQ |
| $.reserve\_destinations[0].squads\_vault\_address | string | 9TY8Wy4SMfrisMUfPK27sA4JysCdAYuNb7KAT45dCvMv |
| $.reserve\_destinations[0].canonical\_associated\_token\_account | string | EArZ81SN2ph8FKL4X8KUS95DGHUCZsupMWZtFX1NySeq |
| $.reserve\_destinations[0].token\_program\_kind | string | spl-token |
| $.monitoring\_and\_reconciliation\_ready | boolean | true |
| $.cross\_chain | string | DISABLED |
| $.reserve\_outflow | string | DISABLED\_CANARY |
| $.canary\_asset\_symbol | string | USDC |
| $.canary\_asset\_mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.preflight\_unix\_timestamp | string | 1785205915 |
| $.executable\_canary\_plan\_sha256 | string | 6b2811d8bda2692f4889006a84bd5f178b3361144ed52e3239012c4bf58bd860 |
| $.lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.executable\_canary\_validation.schema\_version | number | 2 |
| $.executable\_canary\_validation.network | string | mainnet |
| $.executable\_canary\_validation.cluster | string | mainnet-beta |
| $.executable\_canary\_validation.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.executable\_canary\_validation.runtime\_config\_sha256 | string | 4854e3c010eb47683e33af655327f9e6ab436dc67893ff2596ef12be1c424127 |
| $.executable\_canary\_validation.executable\_plan\_sha256 | string | 6b2811d8bda2692f4889006a84bd5f178b3361144ed52e3239012c4bf58bd860 |
| $.executable\_canary\_validation.executable\_plan.schema\_version | number | 1 |
| $.executable\_canary\_validation.executable\_plan.active\_symbol | string | USDC |
| $.executable\_canary\_validation.executable\_plan.pathway\_id | string | 8888888888888888888888888888888888888888888888888888888888888888 |
| $.executable\_canary\_validation.executable\_plan.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.executable\_canary\_validation.executable\_plan.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.executable\_canary\_validation.executable\_plan.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.executable\_canary\_validation.executable\_plan.principal | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.executable\_canary\_validation.executable\_plan.amounts.mint\_asset\_amount | string | 1000000 |
| $.executable\_canary\_validation.executable\_plan.amounts.minted\_issued\_amount | string | 1000000 |
| $.executable\_canary\_validation.executable\_plan.amounts.redeem\_issued\_amount | string | 1000000 |
| $.executable\_canary\_validation.executable\_plan.amounts.redeemed\_asset\_amount | string | 1000000 |
| $.executable\_canary\_validation.executable\_plan.addresses.assetConfig | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.executable\_canary\_validation.executable\_plan.addresses.assetMint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.executable\_canary\_validation.executable\_plan.addresses.assetMintLimitPolicy | string | DePRTku1292XFaviwwhikZmuPamBioUAPamwDCimUj7b |
| $.executable\_canary\_validation.executable\_plan.addresses.assetPauseState | string | AywndbWiaN8Qo6WWk3G1uMRJv8CAGFs3T4KxddpT3T4 |
| $.executable\_canary\_validation.executable\_plan.addresses.assetRedeemLimitPolicy | string | FYvZvktoDu5iyQLknf1qMSZmFHhiCpBBJ1k8AEzCEvgn |
| $.executable\_canary\_validation.executable\_plan.addresses.assetTokenProgram | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.executable\_canary\_validation.executable\_plan.addresses.chanceryConfig | string | 5sPq2NzkiVD2SwWhtBh2mjXbVoDdxrYPLFEtYmsJegek |
| $.executable\_canary\_validation.executable\_plan.addresses.counterpartyLimitPolicy | string | EHNHJaKFrpN5nDSGeYkDsRcDVnAJ76SBZjsKdxjyxNg9 |
| $.executable\_canary\_validation.executable\_plan.addresses.destinationIssuedTokenAccount | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.executable\_canary\_validation.executable\_plan.addresses.eventAuthority | string | HE3WfuAPV3DuUvQXRA2A3g97kW25sHe8E8cfgpvpMyhS |
| $.executable\_canary\_validation.executable\_plan.addresses.feePolicy | string | 11111111111111111111111111111111 |
| $.executable\_canary\_validation.executable\_plan.addresses.issuedMint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.executable\_canary\_validation.executable\_plan.addresses.issuedTokenControl | string | 7XG757nav7dUxsda8f34JASKvNm3fn7hqQcbEPbPXbKS |
| $.executable\_canary\_validation.executable\_plan.addresses.issuedTokenProgram | string | TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb |
| $.executable\_canary\_validation.executable\_plan.addresses.mintAuthority | string | BWB53KgBqDZ75rMnEKohR3arDBtPtonppTx2RmjkqQ2r |
| $.executable\_canary\_validation.executable\_plan.addresses.pathwayLimitPolicy | string | HB1SZ2BJRscwF7UeyhtB8jfACb2gxNsf4J49gq6TjYy6 |
| $.executable\_canary\_validation.executable\_plan.addresses.pathwayPolicy | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.executable\_canary\_validation.executable\_plan.addresses.pauseState | string | DF7VmHRej1Fm7xrZuBqnGVU3jgkLtvotW43fJnNiQmX4 |
| $.executable\_canary\_validation.executable\_plan.addresses.permissionRecord | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.executable\_canary\_validation.executable\_plan.addresses.reserveAssetTokenAccount | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.executable\_canary\_validation.executable\_plan.addresses.reserveAuthority | string | 8anxfyoftY9hPwxdvReet2beFS2HXjcXraPEamo4nGyB |
| $.executable\_canary\_validation.executable\_plan.addresses.reserveDestination | string | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| $.executable\_canary\_validation.executable\_plan.addresses.sourceAssetTokenAccount | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.executable\_canary\_validation.executable\_plan.windows.pathway.hourly | string | 3Xn8jX1sU8Be6WW2cwrsxGqDNXp9YNEGjUfj3ri7egXG |
| $.executable\_canary\_validation.executable\_plan.windows.pathway.daily | string | Gm3gWu2YMPwczkWAtk1Djm9SohVVNxPCQ7c9mVGSwkDC |
| $.executable\_canary\_validation.executable\_plan.windows.pathway.weekly | string | 6RJqto8AN4u6UZqsxgVqc2YABBtuc6JBKYnUS1h2grsB |
| $.executable\_canary\_validation.executable\_plan.windows.pathway.monthly | string | E12hNPmW2zjaXpGo5CjBqkjyf4nfo6kxqcz3FNESEZZw |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_mint.hourly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_mint.daily | string | FGNaiUzNSRHn8LDN2qYmdoRhAzovqYMTGvgqLJCVjrUP |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_mint.weekly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_mint.monthly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_redeem.hourly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_redeem.daily | string | FGNaiUzNSRHn8LDN2qYmdoRhAzovqYMTGvgqLJCVjrUP |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_redeem.weekly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.asset\_redeem.monthly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.counterparty.hourly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.counterparty.daily | string | BnLSJ74V7iBGkgtftwaeJP2fD2XuVHMtewYmpsXnstgz |
| $.executable\_canary\_validation.executable\_plan.windows.counterparty.weekly | null | null |
| $.executable\_canary\_validation.executable\_plan.windows.counterparty.monthly | null | null |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].address | string | 11111111111111111111111111111111 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[0] | string | default\_public\_key |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[1] | string | mint.account.18 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[2] | string | mint.account.19 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[3] | string | mint.account.25 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[4] | string | redeem.account.18 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[5] | string | redeem.account.19 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[6] | string | redeem.account.25 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[0].labels[7] | string | system\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[1].address | string | 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[1].labels[0] | string | PYUSD.mint |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[2].address | string | 2j1TABUW3Mhs2WnBvALxfgV5sFM8a13sE14fGJK2HoS9 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[2].labels[0] | string | confidential\_transfer\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[3].address | string | 2tD4yLn3sPGMex7j3fthi1AXriMPpPAkeFpcRkm49n7L |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[3].labels[0] | string | default\_account\_state\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[4].address | string | 2u1tszSeqZ3qBWF3uNGPFc8TzMk2tdiwknnRMWGWjGWH |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[4].labels[0] | string | USDG.mint |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[5].address | string | 2x5CKkD5Mr46zYjMmaq6xzsiyeS5SUaUjyXtNgcDF28E |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[5].labels[0] | string | authority\_transfer.1 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[6].address | string | 3Xn8jX1sU8Be6WW2cwrsxGqDNXp9YNEGjUfj3ri7egXG |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[6].labels[0] | string | limit\_policy.2222222222222222222222222222222222222222222222222222222222222222.hourly\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[6].labels[1] | string | mint.account.21 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[6].labels[2] | string | pathway.hourly\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[6].labels[3] | string | redeem.account.21 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[7].address | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[7].labels[0] | string | USDC.asset\_config |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[7].labels[1] | string | mint.account.4 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[7].labels[2] | string | redeem.account.4 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[8].address | string | 4UKb8fjkHsSipqLFmrA6d63FcvyyrXyRLt5rmjchb3fx |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[8].labels[0] | string | authority\_transfer.4 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[9].address | string | 4btuhisQwBBm8iabfpp2SMaEi7ATSKT6xAC1VRunWQv9 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[9].labels[0] | string | PYUSD.asset\_pause\_state |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[10].address | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[10].labels[0] | string | canary\_principal |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[10].labels[1] | string | mint.account.15 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[10].labels[2] | string | redeem.account.15 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[11].address | string | 4nVRCxyXZEJ22nkURPm3ghaWGCaYSdAB3BooXkeRzTiQ |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[11].labels[0] | string | limit\_policy.6666666666666666666666666666666666666666666666666666666666666666.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[12].address | string | 4vCLw2brPtvQeN1huYcxmhkW1wdqnT1TYfQtoiS2XJPH |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[12].labels[0] | string | limit\_policy.6666666666666666666666666666666666666666666666666666666666666666 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[13].address | string | 5E8CHQayHZd6VqF2sYqyx8LtudeNyuPwoz18cjRR7XaS |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[13].labels[0] | string | authority\_transfer.2 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[14].address | string | 5iMSLkZdvmYZUb3LPbmvynAujEuyyu7azLeQpRSfjY1p |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[14].labels[0] | string | freeze\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[15].address | string | 5sPq2NzkiVD2SwWhtBh2mjXbVoDdxrYPLFEtYmsJegek |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[15].labels[0] | string | chancery\_config |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[15].labels[1] | string | mint.account.1 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[15].labels[2] | string | redeem.account.1 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[16].address | string | 6RJqto8AN4u6UZqsxgVqc2YABBtuc6JBKYnUS1h2grsB |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[16].labels[0] | string | limit\_policy.2222222222222222222222222222222222222222222222222222222222222222.weekly\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[16].labels[1] | string | mint.account.23 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[16].labels[2] | string | pathway.weekly\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[16].labels[3] | string | redeem.account.23 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[17].address | string | 6tocYVTaHuNp1FmKuMHynyCtaEj2kF4kzEQUXgu3QuDm |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[17].labels[0] | string | USDG.asset\_config |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[18].address | string | 7CxSAqeUTjUy5Esa4iEr6UZFF3UX17LeFXs35uiBg3H2 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[18].labels[0] | string | USDv.asset\_pause\_state |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[19].address | string | 7RRCdBB8qKciyBjTHauN6TzMEWxukPUM4QypNHy4kT9i |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[19].labels[0] | string | USDv.asset\_config |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[20].address | string | 7WR3wkoQ48u5cCzFL7RyeVG86RcBBAAr6dbDrC4fkWWQ |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[20].labels[0] | string | USDT.asset\_config |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[21].address | string | 7XG757nav7dUxsda8f34JASKvNm3fn7hqQcbEPbPXbKS |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[21].labels[0] | string | issued\_token\_control |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[21].labels[1] | string | mint.account.17 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[21].labels[2] | string | redeem.account.17 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[22].address | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[22].labels[0] | string | mint.account.9 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[22].labels[1] | string | redeem.account.7 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[23].address | string | 8Bbsk72QwwxPwna9Taoy5RifjcTrZUuGibx6X5iTkr9P |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[23].labels[0] | string | authority\_transfer.0 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[24].address | string | 8E991o9S9NwmJ8GZTRqdroZeErtuTDNcgJJnhTpMqwh7 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[24].labels[0] | string | pause\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[25].address | string | 8anxfyoftY9hPwxdvReet2beFS2HXjcXraPEamo4nGyB |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[25].labels[0] | string | redeem.account.12 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[25].labels[1] | string | reserve\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[26].address | string | 9TY8Wy4SMfrisMUfPK27sA4JysCdAYuNb7KAT45dCvMv |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[26].labels[0] | string | reserve\_destination.USDC.owner |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[27].address | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[27].labels[0] | string | mint.account.7 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[27].labels[1] | string | redeem.account.9 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[28].address | string | A2y6tLWF39c9pzUKTwsJ9cmn79b8J5px5uE5FYN1M6At |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[28].labels[0] | string | close\_mint\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[29].address | string | ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[29].labels[0] | string | associated\_token\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[30].address | string | AWb5qoz7hyaWqQk4Tj7yVyNZLGhW8RpXwG68wK7ePPPd |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[30].labels[0] | string | PYUSD.asset\_config |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[31].address | string | AddressLookupTab1e1111111111111111111111111 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[31].labels[0] | string | address\_lookup\_table\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[32].address | string | AywndbWiaN8Qo6WWk3G1uMRJv8CAGFs3T4KxddpT3T4 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[32].labels[0] | string | USDC.asset\_pause\_state |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[32].labels[1] | string | mint.account.16 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[32].labels[2] | string | redeem.account.16 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[33].address | string | BDZxRynU9MyqDbB5XQ4NWvyWqcRsXqVQhgeWWYjPm2AP |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[33].labels[0] | string | authority\_transfer.3 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[34].address | string | BMeF8RNKgLsdk7FSD6tL9hsVTQc9md6Vim1oD4fQy8Mw |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[34].labels[0] | string | mint.account.0 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[34].labels[1] | string | module\_activation\_state |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[34].labels[2] | string | redeem.account.0 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[35].address | string | BPFLoaderUpgradeab1e11111111111111111111111 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[35].labels[0] | string | upgradeable\_loader\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[36].address | string | BWB53KgBqDZ75rMnEKohR3arDBtPtonppTx2RmjkqQ2r |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[36].labels[0] | string | mint.account.12 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[36].labels[1] | string | mint\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[37].address | string | BnLSJ74V7iBGkgtftwaeJP2fD2XuVHMtewYmpsXnstgz |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[37].labels[0] | string | counterparty.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[37].labels[1] | string | limit\_policy.5555555555555555555555555555555555555555555555555555555555555555.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[37].labels[2] | string | mint.account.29 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[37].labels[3] | string | redeem.account.29 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[38].address | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[38].labels[0] | string | chancery\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[38].labels[1] | string | mint.account.30 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[38].labels[2] | string | mint.program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[38].labels[3] | string | redeem.account.30 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[38].labels[4] | string | redeem.program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[39].address | string | ComputeBudget111111111111111111111111111111 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[39].labels[0] | string | compute\_budget\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[39].labels[1] | string | mint.program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[39].labels[2] | string | redeem.program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[40].address | string | D1jD6Kedocp18CSmpUADqGZWbVEWs5cGd7CWF9fCasGV |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[40].labels[0] | string | metadata\_update\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[41].address | string | DF7VmHRej1Fm7xrZuBqnGVU3jgkLtvotW43fJnNiQmX4 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[41].labels[0] | string | mint.account.3 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[41].labels[1] | string | pause\_state |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[41].labels[2] | string | redeem.account.3 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[42].address | string | DbFAsRmhTwvY8apxSGjXikrPky4iKMizfFxt4xnxUgzw |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[42].labels[0] | string | permanent\_delegate\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[43].address | string | DePRTku1292XFaviwwhikZmuPamBioUAPamwDCimUj7b |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[43].labels[0] | string | limit\_policy.3333333333333333333333333333333333333333333333333333333333333333 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[43].labels[1] | string | mint.account.26 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[44].address | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[44].labels[0] | string | mint.account.8 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[44].labels[1] | string | redeem.account.8 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[45].address | string | E12hNPmW2zjaXpGo5CjBqkjyf4nfo6kxqcz3FNESEZZw |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[45].labels[0] | string | limit\_policy.2222222222222222222222222222222222222222222222222222222222222222.monthly\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[45].labels[1] | string | mint.account.24 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[45].labels[2] | string | pathway.monthly\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[45].labels[3] | string | redeem.account.24 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[46].address | string | EArZ81SN2ph8FKL4X8KUS95DGHUCZsupMWZtFX1NySeq |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[46].labels[0] | string | reserve\_destination.USDC.token\_account |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[47].address | string | EHNHJaKFrpN5nDSGeYkDsRcDVnAJ76SBZjsKdxjyxNg9 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[47].labels[0] | string | limit\_policy.5555555555555555555555555555555555555555555555555555555555555555 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[47].labels[1] | string | mint.account.28 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[47].labels[2] | string | redeem.account.28 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[48].address | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[48].labels[0] | string | USDC.mint |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[48].labels[1] | string | mint.account.10 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[48].labels[2] | string | redeem.account.10 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[49].address | string | Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[49].labels[0] | string | USDT.mint |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[50].address | string | FGNaiUzNSRHn8LDN2qYmdoRhAzovqYMTGvgqLJCVjrUP |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[50].labels[0] | string | asset\_mint.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[50].labels[1] | string | asset\_redeem.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[50].labels[2] | string | limit\_policy.3333333333333333333333333333333333333333333333333333333333333333.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[50].labels[3] | string | limit\_policy.4444444444444444444444444444444444444444444444444444444444444444.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[50].labels[4] | string | mint.account.27 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[50].labels[5] | string | redeem.account.27 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[51].address | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[51].labels[0] | string | mint.account.5 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[51].labels[1] | string | pathway\_policy.8888888888888888888888888888888888888888888888888888888888888888 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[51].labels[2] | string | redeem.account.5 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[52].address | string | FMEKoJvVVVskPZszzsQoQX9VkfY7QSss51o64ndzCfzT |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[52].labels[0] | string | USDG.asset\_pause\_state |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[53].address | string | FYvZvktoDu5iyQLknf1qMSZmFHhiCpBBJ1k8AEzCEvgn |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[53].labels[0] | string | limit\_policy.4444444444444444444444444444444444444444444444444444444444444444 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[53].labels[1] | string | redeem.account.26 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[54].address | string | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[54].labels[0] | string | reserve\_destination.USDC |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[55].address | string | FvH4KcTwddvPqop9fYfGFjF65dmFP5EfkqEx1pZzfH3J |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[55].labels[0] | string | USDT.asset\_pause\_state |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[56].address | string | GK4qFFN4p9qCdLEz1etPXBoKSJUCeARMt8dVu2ptiwBc |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[56].labels[0] | string | metadata\_pointer\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[57].address | string | GZKiYVpRvTTRpkNU27Jn2v5ExVRidryo7dqjgBhTJZcR |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[57].labels[0] | string | transfer\_hook\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[58].address | string | Gm3gWu2YMPwczkWAtk1Djm9SohVVNxPCQ7c9mVGSwkDC |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[58].labels[0] | string | limit\_policy.2222222222222222222222222222222222222222222222222222222222222222.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[58].labels[1] | string | mint.account.22 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[58].labels[2] | string | pathway.daily\_usage\_window |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[58].labels[3] | string | redeem.account.22 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[59].address | string | HB1SZ2BJRscwF7UeyhtB8jfACb2gxNsf4J49gq6TjYy6 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[59].labels[0] | string | limit\_policy.2222222222222222222222222222222222222222222222222222222222222222 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[59].labels[1] | string | mint.account.20 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[59].labels[2] | string | redeem.account.20 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[60].address | string | HE3WfuAPV3DuUvQXRA2A3g97kW25sHe8E8cfgpvpMyhS |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[60].labels[0] | string | event\_authority |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[60].labels[1] | string | mint.account.2 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[60].labels[2] | string | redeem.account.2 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[61].address | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[61].labels[0] | string | mint.account.6 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[61].labels[1] | string | permission.4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[61].labels[2] | string | redeem.account.6 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[62].address | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[62].labels[0] | string | mint.account.13 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[62].labels[1] | string | redeem.account.13 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[62].labels[2] | string | spl\_token\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[63].address | string | TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[63].labels[0] | string | mint.account.14 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[63].labels[1] | string | redeem.account.14 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[63].labels[2] | string | token\_2022\_program |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[64].address | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[64].labels[0] | string | USDv.mint |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[64].labels[1] | string | mint.account.11 |
| $.executable\_canary\_validation.executable\_plan.lookup\_table\_inventory[64].labels[2] | string | redeem.account.11 |
| $.executable\_canary\_validation.lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.executable\_canary\_validation.lookup\_table\_lifecycle\_journal\_sha256 | string | f96cdd6b5cda3e79db35cebd5e3627869bb74f50167080c06a076ee68b11ab28 |
| $.executable\_canary\_validation.lookup\_table\_address | string | 5axj81KGJp18dsEq4kH22B7MvkossN8GfHXUVKaeSFUq |
| $.executable\_canary\_validation.lookup\_table\_creation\_signature | string | 5aE9b8vPFitQTiG7aUtN3sNhtSBwJRLyQM8Nt9zhUkdLwtSrjj7sdyz68mkwp4HEy7yh1ufUSq9xASkrDYvkkp1a |
| $.executable\_canary\_validation.lookup\_table\_extension\_signatures[0] | string | 2f6VomMKVFd2PPs3bYseMu95gjFJ4pF87V7Awp53azECbEaEKWz3jMKafRrhdjReW2yq5t5w9Ek4zmmbgYX7o6pU |
| $.executable\_canary\_validation.lookup\_table\_extension\_signatures[1] | string | 43BkwGNyt5NXGpJDje3kayGSveJC9Q2R1C3Yj22PppVg1acJ9wkQEzMKiVjhWAnTiFQN3Pq8hLdQ7ZCAUh5bUSvq |
| $.executable\_canary\_validation.lookup\_table\_extension\_signatures[2] | string | 5VtK2e5JJag6YxM8JPw5CRsiMkYyPBkiPmgFrF7z4X3tkn4p1vLgctkbf3AF41ZYqSLHxcVFmXAoc1Ne48VjooP6 |
| $.executable\_canary\_validation.lookup\_table\_extension\_signatures[3] | string | jSki9sdEKJDhBJ4azegj1T6M5HYHwTqmikLXo3AoBUpKn4SAXVJnNhzoiWh7ixJCCZjiyPuMX9rvP4mRF3DML4L |
| $.executable\_canary\_validation.lookup\_table\_freeze\_signature | string | 2zdn25YtQy2EkZd5yq5KrvqDvRwwhz6PxabbRJjjsYesTZ4v67hdnQ9XiGfbmAtDy7NR8kCdz7UePcnUmguAT4Mq |
| $.executable\_canary\_validation.lookup\_table\_addresses\_sha256 | string | 7d392dca08ea64ef9b926d1b0fffda07b1a078c2389dd958fdb2f8ae727161e3 |
| $.executable\_canary\_validation.lookup\_table\_last\_extended\_slot | string | 435656107 |
| $.executable\_canary\_validation.lookup\_table\_warmed\_up | boolean | true |
| $.executable\_canary\_validation.mint\_transaction.version | number | 0 |
| $.executable\_canary\_validation.mint\_transaction.wire\_length | number | 461 |
| $.executable\_canary\_validation.mint\_transaction.message\_sha256 | string | 5baba4f25905e77837b100561bde31bed38fb39d1458816bdd1a572a4cc30720 |
| $.executable\_canary\_validation.mint\_transaction.wire\_sha256 | string | 275086260000ab6a7d32c1e9e9448191e2c11dc4be04f1c0988461ca03304c16 |
| $.executable\_canary\_validation.redeem\_transaction.version | number | 0 |
| $.executable\_canary\_validation.redeem\_transaction.wire\_length | number | 461 |
| $.executable\_canary\_validation.redeem\_transaction.message\_sha256 | string | 7fc21b3ecb93df5ff11bbb7d778841f40ff56b8a33d07530b27aaa012070adca |
| $.executable\_canary\_validation.redeem\_transaction.wire\_sha256 | string | 648a6f9a288783bc34b33d22aab3caa4dbb4b04c6aa7c740151230ff95ca8b60 |
| $.executable\_canary\_validation.collateral\_mint.address | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.executable\_canary\_validation.collateral\_mint.token\_program | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.executable\_canary\_validation.collateral\_mint.decimals | number | 6 |
| $.executable\_canary\_validation.collateral\_mint.transfer\_hook | string | absent |
| $.executable\_canary\_validation.collateral\_mint.extension\_mask\_low | string | 0 |
| $.executable\_canary\_validation.collateral\_mint.extension\_mask\_high | string | 0 |
| $.executable\_canary\_validation.collateral\_mint.extension\_names | array | [] |
| $.executable\_canary\_validation.source\_asset\_balance | string | 5000000 |
| $.executable\_canary\_validation.required\_source\_asset\_balance | string | 1000000 |
| $.executable\_canary\_validation.accounts[0].address | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.executable\_canary\_validation.accounts[0].owner | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.executable\_canary\_validation.accounts[0].lamports | string | 2839680 |
| $.executable\_canary\_validation.accounts[0].data\_sha256 | string | 69d11189b5b483f42687ddbb0dc202c5be2fc0afc1c04ec61dbd53f919f9dc3e |
| $.executable\_canary\_validation.accounts[0].observed\_at\_slot | string | 435658139 |
| $.executable\_canary\_validation.accounts[1].address | string | 5axj81KGJp18dsEq4kH22B7MvkossN8GfHXUVKaeSFUq |
| $.executable\_canary\_validation.accounts[1].owner | string | AddressLookupTab1e1111111111111111111111111 |
| $.executable\_canary\_validation.accounts[1].lamports | string | 15757440 |
| $.executable\_canary\_validation.accounts[1].data\_sha256 | string | 494ec59ee6cbbb53173a5e0f29822af32b112af9cdcb03d465fc2108a60c396b |
| $.executable\_canary\_validation.accounts[1].observed\_at\_slot | string | 435658135 |
| $.executable\_canary\_validation.accounts[2].address | string | 5sPq2NzkiVD2SwWhtBh2mjXbVoDdxrYPLFEtYmsJegek |
| $.executable\_canary\_validation.accounts[2].owner | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.executable\_canary\_validation.accounts[2].lamports | string | 4176000 |
| $.executable\_canary\_validation.accounts[2].data\_sha256 | string | e79bb6b060d056ae990150671157a8e1b17ed6eaaa8f9f7928cae72c30d857cc |
| $.executable\_canary\_validation.accounts[2].observed\_at\_slot | string | 435658138 |
| $.executable\_canary\_validation.accounts[3].address | string | 7XG757nav7dUxsda8f34JASKvNm3fn7hqQcbEPbPXbKS |
| $.executable\_canary\_validation.accounts[3].owner | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.executable\_canary\_validation.accounts[3].lamports | string | 5456640 |
| $.executable\_canary\_validation.accounts[3].data\_sha256 | string | 0638fecf97039b21db9cc2a5751f14f8a435fbc14615c4f497ebc44bb8426603 |
| $.executable\_canary\_validation.accounts[3].observed\_at\_slot | string | 435658139 |
| $.executable\_canary\_validation.accounts[4].address | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.executable\_canary\_validation.accounts[4].owner | string | TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb |
| $.executable\_canary\_validation.accounts[4].lamports | string | 2136720 |
| $.executable\_canary\_validation.accounts[4].data\_sha256 | string | 660d7b0877916dce42eb3000d53b80ce16bd191fb569cb861b41a809c7a18a7a |
| $.executable\_canary\_validation.accounts[4].observed\_at\_slot | string | 435658139 |
| $.executable\_canary\_validation.accounts[5].address | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.executable\_canary\_validation.accounts[5].owner | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.executable\_canary\_validation.accounts[5].lamports | string | 2039280 |
| $.executable\_canary\_validation.accounts[5].data\_sha256 | string | 84a949be233f3f44a9d031c75de10520cde79d5af010f83c4182ae5ad03e22c6 |
| $.executable\_canary\_validation.accounts[5].observed\_at\_slot | string | 435658140 |
| $.executable\_canary\_validation.accounts[6].address | string | DF7VmHRej1Fm7xrZuBqnGVU3jgkLtvotW43fJnNiQmX4 |
| $.executable\_canary\_validation.accounts[6].owner | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.executable\_canary\_validation.accounts[6].lamports | string | 1670400 |
| $.executable\_canary\_validation.accounts[6].data\_sha256 | string | bf1318ad791ab7dff2d955d5f1806ea89ee137aca7499b8ac81b9a3458dd249d |
| $.executable\_canary\_validation.accounts[6].observed\_at\_slot | string | 435658138 |
| $.executable\_canary\_validation.accounts[7].address | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.executable\_canary\_validation.accounts[7].owner | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.executable\_canary\_validation.accounts[7].lamports | string | 2039280 |
| $.executable\_canary\_validation.accounts[7].data\_sha256 | string | 79dc0a38c81d451d6ea65671188bc17f99ed42f3cbb45a80f015db5f0deb0d98 |
| $.executable\_canary\_validation.accounts[7].observed\_at\_slot | string | 435658140 |
| $.executable\_canary\_validation.accounts[8].address | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.executable\_canary\_validation.accounts[8].owner | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.executable\_canary\_validation.accounts[8].lamports | string | 516951819632 |
| $.executable\_canary\_validation.accounts[8].data\_sha256 | string | 1a0141db96157b85326c9284fb7f8da996ed3af5e413c0136e8a92c1e6d68dbf |
| $.executable\_canary\_validation.accounts[8].observed\_at\_slot | string | 435658140 |
| $.executable\_canary\_validation.accounts[9].address | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.executable\_canary\_validation.accounts[9].owner | string | TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb |
| $.executable\_canary\_validation.accounts[9].lamports | string | 12000000 |
| $.executable\_canary\_validation.accounts[9].data\_sha256 | string | 56246a8491af3b902f647aa16007d435492db1ccf438fe696c5253946e58676a |
| $.executable\_canary\_validation.accounts[9].observed\_at\_slot | string | 435658140 |
| $.executable\_canary\_validation.rpc\_agreement.primary\_genesis\_hash | string | 5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d |
| $.executable\_canary\_validation.rpc\_agreement.secondary\_genesis\_hash | string | 5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d |
| $.executable\_canary\_validation.rpc\_agreement.primary\_finalized\_slot | string | 435658116 |
| $.executable\_canary\_validation.rpc\_agreement.secondary\_finalized\_slot | string | 435658115 |
| $.executable\_canary\_validation.rpc\_agreement.finalized\_slot\_divergence | string | 1 |
| $.executable\_canary\_validation.network\_writes\_performed | boolean | false |
| $.network\_writes\_performed | boolean | false |


### Release readiness - artifacts/release-readiness.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | release-readiness |
| Source path | artifacts/release-readiness.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/assurance/release-readiness.json |
| Media type | application/json |
| Report detail | full |
| Size | 8127 bytes |
| SHA-256 | 53d5386fa436b03ca7e1801b797e4b70333778b862edd6279a963d3d8b63642d |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.runtime\_readiness | string | derived\_from\_checksum\_verified\_mainnet\_evidence |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.assessed\_at | string | 2026-07-29 |
| $.runtime\_readiness | string | derived\_from\_checksum\_verified\_mainnet\_evidence |
| $.capabilities.simultaneous\_multi\_scope\_limits | boolean | true |
| $.capabilities.cross\_chain\_trust\_policy\_widening\_timelocked | boolean | true |
| $.capabilities.pathway\_policy\_references\_validated\_at\_write\_time | boolean | true |
| $.capabilities.reserve\_signing\_authority\_separated | boolean | true |
| $.capabilities.reserve\_withdrawal\_containment\_enforced | boolean | true |
| $.capabilities.measured\_token\_transfer\_evidence | boolean | true |
| $.capabilities.sbf\_artifact\_under\_test\_source\_bound | boolean | true |
| $.capabilities.issued\_token\_launch\_configuration\_validated | boolean | true |
| $.capabilities.release\_evidence\_gate\_enforced | boolean | true |
| $.capabilities.audit\_evidence\_complete | boolean | true |
| $.capabilities.asset\_extension\_refresh\_behavior\_covered | boolean | true |
| $.capabilities.property\_fuzz\_suite\_present | boolean | true |
| $.capabilities.formal\_verification\_gate\_enforced | boolean | true |
| $.capabilities.cross\_chain\_launch\_disabled | boolean | true |
| $.capabilities.trusted\_asset\_observation\_expiry\_disabled | boolean | true |
| $.capabilities.mainnet\_activation\_ceremony\_enforced | boolean | true |
| $.capabilities.runtime\_evidence\_chain\_enforced | boolean | true |
| $.capabilities.exact\_toolchain\_pinned | boolean | true |
| $.capabilities.verified\_build\_reproducible | boolean | true |
| $.capabilities.source\_publicly\_available | boolean | true |
| $.capabilities.metadata\_network\_bounds\_enforced | boolean | true |
| $.notes[0] | string | Static release readiness is immutable source evidence; production runtime readiness is derived only from checksum-verified evidence under the configured .mainnet directory. |
| $.notes[1] | string | Deployment readiness requires every static capability and production release evidence. Production readiness additionally validates the complete bootstrap, activation, role-handoff, ProgramData-handoff, and final readback hash chain. |
| $.notes[2] | string | USDv, USDC, USDT, USDG, and PYUSD use max\_extension\_observation\_age\_slots = 0 for this trusted-provider launch; explicit refresh remains fail-closed but no expiry runner is required. |
| $.notes[3] | string | The canary activation ceremony configures policies, reserve destinations, permissions, restrictive limits, one active collateral asset, and keeps reserve outflow disabled before authority separation. |
| $.notes[4] | string | simultaneous\_multi\_scope\_limits: implemented via PathwayPolicy dimension references (asset mint/redeem, counterparty, executor), template-policy registration coherence, and handler-selected policy/window accounts. Evidence = Rust policy tests plus tests/e2e/07d\_limits\_dimensions.test.ts, including delegated executor accrual and fail-closed omission. A green \`yarn test:release\` run on a full toolchain is required before production approval. |
| $.notes[5] | string | cross\_chain\_trust\_policy\_widening\_timelocked: remote-domain policies register fully paused against an active compatible signer set; direct mutation is containment-only; signer-set registration, policy trust/economic widening, identity/signer changes, and pause relaxation consume Dangerous pending changes bound to canonical old/new semantic hashes. Evidence = Rust classifier tests, tests/unit/cross\_chain\_policy\_change.test.ts, tests/unit/cross\_chain\_hardening\_source.test.ts, and tests/e2e/15\_cross\_chain.test.ts. A green Rust/SBF/LiteSVM release run remains required before production approval. |
| $.notes[6] | string | pathway\_policy\_references\_validated\_at\_write\_time: all register, direct-update, and pending-update paths load canonical referenced policies before allocation or mutation and reject missing, wrong-scope, unsupported, or incoherent references. Evidence = Rust reference-validation module, source-order assertions, and pathway E2E rejection coverage. A green Rust/SBF/LiteSVM release run remains required before production approval. |
| $.notes[7] | string | reserve\_signing\_authority\_separated: reserve collateral ATAs derive from the dedicated reserve-authority PDA; freeze-authority is consumed only by issued-token freeze/thaw. Evidence = PDA/unit/source-invariant tests and migrated reserve/settlement fixtures. |
| $.notes[8] | string | reserve\_withdrawal\_containment\_enforced: every reserve destination binds a destination-scoped withdrawal LimitPolicy; every named or permissioned withdrawer is subject to per-transaction and fixed-UTC-day caps, canonical current-window accounting, and live destination token owner/mint revalidation. Evidence = Rust limit tests and reserve E2E cap/binding tests. |
| $.notes[9] | string | measured\_token\_transfer\_evidence: settlement mint, settlement redeem fee routing, and reserve withdrawal evidence append destination-credit measurements while preserving requested/gross fields. Evidence = transfer-fee and reserve E2E assertions plus generated event parity tests. |
| $.notes[10] | string | sbf\_artifact\_under\_test\_source\_bound: LiteSVM validates a schema-v2 SBF manifest binding the ELF SHA-256 to the exact Agave release pin, build cluster, metadata mode, all Rust/Cargo/xtask inputs, canonical IDL, and embedded security metadata. Direct test-file invocation cannot bypass validation, and successful release CI retains the tested ELF and manifest as one workflow artifact. Evidence = toolchain/manifest mutation unit tests, alignment/source-invariant gates, and the release workflow. |
| $.notes[11] | string | issued\_token\_launch\_configuration\_validated: artifacts/issued-token-launch.json pins USDv name, symbol, HTTPS URI, Token-2022 program, decimals, off-chain JSON SHA-256, reserved extensions, and the Chancery-upgrade-only metadata update posture. |
| $.notes[12] | string | release\_evidence\_gate\_enforced: production readiness validates artifacts/release-evidence.json and its companion SHA-256 against the exact SBF manifest, ELF hash, source hash, IDL, security metadata, audit evidence, launch config, and generated-artifact manifest. |
| $.notes[13] | string | audit\_evidence\_complete: scripts/validate/ValidateAuditEvidence.mjs strictly validates the complete audits/ inventory, MANIFEST.sha256 digest claims, PROVENANCE.json source-tree binding, remediation-ledger counts and closure states, placeholder absence, and current-evidence path/hash/size tuples. Release-evidence generation consumes that validator. |
| $.notes[14] | string | asset\_extension\_refresh\_behavior\_covered: LiteSVM E2E exercises collateral observation refresh, slot update, and AssetExtensionRefreshed evidence. |
| $.notes[15] | string | property\_fuzz\_suite\_present: deterministic property tests exercise fee conservation/bounds and usage-window accumulation over a reproducible pseudo-random corpus. |
| $.notes[16] | string | formal\_verification\_gate\_enforced: the release suite pins qedgen 2.42.0 and Lean 4.30.0 and requires six canonical stages (setup, model parity, remediation parity, byte-reproducible regeneration, Lean/QED validity with 273/273 reconciliation, and readiness with P002 closed). Schema-2 evidence binds the 489 raw generated, 491 patched generated, 74 durable, and 565 active theorem surface; exact theorem/QED/IDL name-set hashes; formal/runtime/specification trees; associated formal regression tests; readiness; tool versions; canonical executions; and the generated PASS report. Active formal evidence is intentionally absent until a pinned yarn fv:ci run succeeds. |
| $.notes[17] | string | cross\_chain\_launch\_disabled: the module defaults disabled and production configuration reads the activation account back and refuses to continue unless CROSS\_CHAIN remains DISABLED. |
| $.notes[18] | string | The EVM daughter contract is deferred and does not block Solana production while CROSS\_CHAIN remains disabled. |
| $.notes[19] | string | verified\_build\_reproducible: the deployed ELF is produced by \`solana-verify build\` inside a digest-pinned container image with --features embed-metadata, and is reproducible by any third party from the published source at the anchored revision. Evidence = the executable hash recorded in the build provenance record matching \`solana-verify get-program-hash\` against the live program. |
| $.notes[20] | string | source\_publicly\_available: the source tree is published, so build provenance no longer relies on auditor-only access. The distribution-provenance gate that formerly attested closed-source vendor and legal material has been removed; vendored packages and governing documents are first-party and covered by the repository licence and the assessed tree hash. |
| $.deferred\_capabilities.evm\_daughter\_contract\_implemented\_and\_tested | boolean | false |


### Audit provenance - audits/PROVENANCE.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-provenance |
| Source path | audits/PROVENANCE.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/audit/PROVENANCE.json |
| Media type | application/json |
| Report detail | full |
| Size | 27013 bytes |
| SHA-256 | ff5d8188bbeabcbc8357e0ec8dfde79715499b528f9c0c9c4095bf8dce718999 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.generated\_at\_utc | string | 2026-07-30T16:56:18.928Z |
| $.audit\_repository | string | accretion-xyz/2026-solomon-dao-chancery-audit-A26SOL1 |
| $.assessment.total\_exported\_records | number | 73 |
| $.assessment.closed\_actionable\_findings | number | 69 |
| $.assessment.open\_tracker\_or\_general\_note\_records | number | 4 |
| $.assessment.closed\_findings\_fixed\_or\_strengthened\_by\_source\_review | number | 69 |
| $.assessment.incomplete\_remediations\_remaining | number | 0 |
| $.assessment.confirmed\_reversions | number | 0 |
| $.assessment.basis[0] | string | byte-preserved Accretion issue and comment exports |
| $.assessment.basis[1] | string | complete audit-directory checksum inventory from canonical Git blobs |
| $.assessment.basis[2] | string | closed-record source and regression-evidence validation |
| $.assessment.basis[3] | string | deterministic prospective-index or committed-HEAD source-tree digest excluding generated audit outputs and release-runtime source provenance |
| $.assessment.execution\_boundary | string | Source-level audit closure does not replace the pinned Rust, SBF, LiteSVM, TypeScript, QED, Lean, release-attestation, live-RPC, and authority-ceremony executions required before production. |
| $.input\_artifacts[0].name | string | chancery-main.zip |
| $.input\_artifacts[0].sha256 | string | dd2e899bd34515586204b2c6ebda0bb35f8ee552357b923d6c5e5f41050cf760 |
| $.input\_artifacts[0].role | string | review-session export of the audited baseline |
| $.input\_artifacts[0].git\_tree\_commit | string | d8c0c5dc2b4d33e9e50ad26692733ec144d77a42 |
| $.input\_artifacts[0].in\_source\_control | boolean | false |
| $.input\_artifacts[1].name | string | issues(1).json |
| $.input\_artifacts[1].repository\_path | string | audits/accretion/issues.json |
| $.input\_artifacts[1].sha256 | string | 5b9944afe57fac6db12a48b648ca412b579429ad20193d9d6027691f44fcc4c5 |
| $.input\_artifacts[1].role | string | byte-preserved Accretion issue export |
| $.input\_artifacts[2].name | string | comments(1).json |
| $.input\_artifacts[2].repository\_path | string | audits/accretion/comments.json |
| $.input\_artifacts[2].sha256 | string | 014e0e23370bd1fb0fed821166d666b599344fdfd22c693d65f6dfa1c850b35d |
| $.input\_artifacts[2].role | string | byte-preserved Accretion comment export |
| $.current\_evidence[0].path | string | .gitattributes |
| $.current\_evidence[0].sha256 | string | 861f762f732f48e4623d02525abacb78d213595b502fe9d20d6e0fd1883ca61c |
| $.current\_evidence[0].size\_bytes | number | 1783 |
| $.current\_evidence[1].path | string | .release/README.md |
| $.current\_evidence[1].sha256 | string | b8d277fbf268da22ffa6b525993a6662684179af5d6b1a856df90e052f57a5a2 |
| $.current\_evidence[1].size\_bytes | number | 2260 |
| $.current\_evidence[2].path | string | config/release-artifact-attestation-policy.json |
| $.current\_evidence[2].sha256 | string | 88bc9101250152749face943f730ac15d8838070134287e1579a5a756b1171e0 |
| $.current\_evidence[2].size\_bytes | number | 1745 |
| $.current\_evidence[3].path | string | config/mainnet-plan.example.json |
| $.current\_evidence[3].sha256 | string | 8136ca62648dec977578d3c2f3db87deb33f28c3463e6c85055b7982c899a2a6 |
| $.current\_evidence[3].size\_bytes | number | 10879 |
| $.current\_evidence[4].path | string | audits/REMEDIATION\_LEDGER.json |
| $.current\_evidence[4].sha256 | string | eb9a4977e2cf2f12f45e658a13281cc0f7b22b92c1ed2acb3ee1448eefedc21c |
| $.current\_evidence[4].size\_bytes | number | 84450 |
| $.current\_evidence[5].path | string | docs/AUDIT.md |
| $.current\_evidence[5].sha256 | string | 45adbc5e5b927970b5679c458e377f0d113e4e9294f8b699fbd290b315e24108 |
| $.current\_evidence[5].size\_bytes | number | 11960 |
| $.current\_evidence[6].path | string | docs/deployment/LOCAL\_RELEASE\_CEREMONY.md |
| $.current\_evidence[6].sha256 | string | b9a13d8a50fedc65b03d93eb65c7ce89a564052600f0c8d91ebdc6c71ac6388e |
| $.current\_evidence[6].size\_bytes | number | 22551 |
| $.current\_evidence[7].path | string | docs/deployment/SQUADS\_V4\_OWNER\_HANDOFF.md |
| $.current\_evidence[7].sha256 | string | 6d38241a9a4f3c1ca716cee6bdc100b742acf213733eee46818a526e21f4437d |
| $.current\_evidence[7].size\_bytes | number | 13340 |
| $.current\_evidence[8].path | string | docs/reviews/2026-07-18-remediation-review.md |
| $.current\_evidence[8].sha256 | string | a0536e00134586771975d74e00da3efef40ff878cfd361bf56d9f14bba7e48d1 |
| $.current\_evidence[8].size\_bytes | number | 14463 |
| $.current\_evidence[9].path | string | docs/testing/SOURCE\_REVIEW\_AND\_VALIDATION.md |
| $.current\_evidence[9].sha256 | string | 391345cce7ce40355d62c061be741c28406b38c29b50d9a1e3f2f55909f58bf4 |
| $.current\_evidence[9].size\_bytes | number | 14695 |
| $.current\_evidence[10].path | string | package.json |
| $.current\_evidence[10].sha256 | string | e22ead5a5ae21a0bcb6e5f1f2339f51707f29810bc73f4f963dccf19b126f84c |
| $.current\_evidence[10].size\_bytes | number | 37233 |
| $.current\_evidence[11].path | string | programs/chancery/src/modules/cross\_chain/instructions/reclaim\_expired\_outbound.rs |
| $.current\_evidence[11].sha256 | string | 58bc355981bbeec93edd380beda1745ddf661bac6abe07f89ec617ae6ccd7fb0 |
| $.current\_evidence[11].size\_bytes | number | 34308 |
| $.current\_evidence[12].path | string | programs/chancery/src/modules/cross\_chain/instructions/update\_remote\_domain\_policy.rs |
| $.current\_evidence[12].sha256 | string | 959b00d93b7b3abb74292c125a1c207e1af69b6aba20cd2aaa43e4fd954bdb17 |
| $.current\_evidence[12].size\_bytes | number | 17010 |
| $.current\_evidence[13].path | string | programs/chancery/src/modules/cross\_chain/state/outbound\_reclaim\_record.rs |
| $.current\_evidence[13].sha256 | string | 3386d73a2edb0fee955ad3c491460baf050de041f76028667f1bd2d00b3fc954 |
| $.current\_evidence[13].size\_bytes | number | 9093 |
| $.current\_evidence[14].path | string | programs/chancery/src/modules/evidence/emit/cross\_chain.rs |
| $.current\_evidence[14].sha256 | string | 1ccdd7fada3d514f95ad8fdf927012d67e3b5d800ede3a3e4ee1380916f2f86a |
| $.current\_evidence[14].size\_bytes | number | 20536 |
| $.current\_evidence[15].path | string | programs/chancery/src/modules/issuance/instructions/verify\_issued\_token\_deployment.rs |
| $.current\_evidence[15].sha256 | string | 1900b20e621489d2540a3e181898fadacbe434f32dbffd8346c360dfd19b5832 |
| $.current\_evidence[15].size\_bytes | number | 13943 |
| $.current\_evidence[16].path | string | programs/chancery/src/modules/limits/state/usage\_window.rs |
| $.current\_evidence[16].sha256 | string | c2fb53809ce63235460e1ea43dd09e6d5c7d91459d0282e447336fc17e0171a2 |
| $.current\_evidence[16].size\_bytes | number | 27618 |
| $.current\_evidence[17].path | string | programs/chancery/src/state\_loader.rs |
| $.current\_evidence[17].sha256 | string | 733bd8df059fa0e322fa56e732f4ea077b17f7939ca072370164516a0fb9d282 |
| $.current\_evidence[17].size\_bytes | number | 10402 |
| $.current\_evidence[18].path | string | scripts/audit/AuditEvidence.mjs |
| $.current\_evidence[18].sha256 | string | 0247b4280e195a7b1a0df244bcbf32fecf86d763380aac046b1ffdff92ded500 |
| $.current\_evidence[18].size\_bytes | number | 17653 |
| $.current\_evidence[19].path | string | scripts/audit/AuditEvidenceConfig.mjs |
| $.current\_evidence[19].sha256 | string | 55e89a2963eb351874828d01aa2e4296d2d64b6f559758c184c9bcfbf66b3e9f |
| $.current\_evidence[19].size\_bytes | number | 7851 |
| $.current\_evidence[20].path | string | scripts/audit/ValidateAuditEvidence.mjs |
| $.current\_evidence[20].sha256 | string | 5d0147ead7683c821b696abf253563f1b0c233f209bcb93f8cdd127800e4f5c8 |
| $.current\_evidence[20].size\_bytes | number | 760 |
| $.current\_evidence[21].path | string | scripts/core/ArchivePathPolicy.mjs |
| $.current\_evidence[21].sha256 | string | 279e4ca888e91256d2ce443bc188762da4a3af98e531691ce993b1d761414742 |
| $.current\_evidence[21].size\_bytes | number | 2594 |
| $.current\_evidence[22].path | string | scripts/core/ChecksumEvidence.mjs |
| $.current\_evidence[22].sha256 | string | 4996cad64d80fa9e81832e58cec3c104563317094b4aaa97678e29a66328aef9 |
| $.current\_evidence[22].size\_bytes | number | 3090 |
| $.current\_evidence[23].path | string | scripts/core/CommandRunner.mjs |
| $.current\_evidence[23].sha256 | string | 48ab740a8a214a9ca2de701aa6049cf8546f0e38535f200b98b6f60022224e9f |
| $.current\_evidence[23].size\_bytes | number | 1126 |
| $.current\_evidence[24].path | string | scripts/core/Ed25519.mjs |
| $.current\_evidence[24].sha256 | string | bf1f123737fa902edea233b8c4d43156e90d6b19e663f968e6448b1b6bb64bfd |
| $.current\_evidence[24].size\_bytes | number | 7437 |
| $.current\_evidence[25].path | string | scripts/core/FileSystem.mjs |
| $.current\_evidence[25].sha256 | string | c59f587e50075b080645835272d4f56249adeedd73b41588113d2925513db741 |
| $.current\_evidence[25].size\_bytes | number | 7100 |
| $.current\_evidence[26].path | string | scripts/core/GitContent.mjs |
| $.current\_evidence[26].sha256 | string | 42963085eaa8c7c5a19b840b41be835e166eb80e1ece2ef769d38de06f9c5ac8 |
| $.current\_evidence[26].size\_bytes | number | 11711 |
| $.current\_evidence[27].path | string | scripts/core/NetworkIdentity.mjs |
| $.current\_evidence[27].sha256 | string | 9dd2dd593c7de9cfb9249b610111cc4ad1e63f85fff30e2361463c943ccc0ac3 |
| $.current\_evidence[27].size\_bytes | number | 2997 |
| $.current\_evidence[28].path | string | scripts/core/ProcessEnvironment.mjs |
| $.current\_evidence[28].sha256 | string | def67aeb7f6b422e9cf15483cc7e09210b207d3ac0d49b87220774d3cfe98df3 |
| $.current\_evidence[28].size\_bytes | number | 3466 |
| $.current\_evidence[29].path | string | scripts/core/ReleaseControl.mjs |
| $.current\_evidence[29].sha256 | string | 9ea66281b367e89fcb79c21b6e54b4b719158c1399111a765fdc40ade35a16f0 |
| $.current\_evidence[29].size\_bytes | number | 2967 |
| $.current\_evidence[30].path | string | scripts/core/Ordering.ts |
| $.current\_evidence[30].sha256 | string | 616abdfaa593bd1b39f87540d0b4ea2bccf9f10b95875c5e97b25a622ea909aa |
| $.current\_evidence[30].size\_bytes | number | 160 |
| $.current\_evidence[31].path | string | scripts/core/PublicKeyUtil.ts |
| $.current\_evidence[31].sha256 | string | d9d7fc07ca59ed3eb96039caff45738201317b41371fa5998d9aed57af6b6f3a |
| $.current\_evidence[31].size\_bytes | number | 2056 |
| $.current\_evidence[32].path | string | scripts/core/RepositoryCli.mjs |
| $.current\_evidence[32].sha256 | string | 4f342f5e463fd098bedaf67c2e158581f820d4fc42d3e4f14bd24fb6a34db72c |
| $.current\_evidence[32].size\_bytes | number | 3722 |
| $.current\_evidence[33].path | string | scripts/core/RepositoryOutputs.mjs |
| $.current\_evidence[33].sha256 | string | bffed45cd9108f90c140ca22eafe8f87312e16d1ba35be64b02973f49850bcfb |
| $.current\_evidence[33].size\_bytes | number | 390 |
| $.current\_evidence[34].path | string | scripts/core/ScriptValueAssertions.ts |
| $.current\_evidence[34].sha256 | string | b10c2d0dc978fc9c6b5e3c4f0eace1be60beb7bbf15c86354dc2a137d373f631 |
| $.current\_evidence[34].size\_bytes | number | 952 |
| $.current\_evidence[35].path | string | scripts/core/SolanaKeypairFile.mjs |
| $.current\_evidence[35].sha256 | string | ef2ec68184d49c1c49f8b285fd009a174618fcba4c4d99208b2666375d7da1cd |
| $.current\_evidence[35].size\_bytes | number | 5062 |
| $.current\_evidence[36].path | string | scripts/core/StrictJson.mjs |
| $.current\_evidence[36].sha256 | string | 677d99c8551dc8efd73672ff24f9e785ac9b923942628733f0e8de2f84a6568c |
| $.current\_evidence[36].size\_bytes | number | 6620 |
| $.current\_evidence[37].path | string | scripts/core/Validation.mjs |
| $.current\_evidence[37].sha256 | string | 7eafe716b838fad2b633ac1c9e74a628de87d553a2897dd5fac5f88304c2f95a |
| $.current\_evidence[37].size\_bytes | number | 3601 |
| $.current\_evidence[38].path | string | scripts/deployment/PrepareMainnetWorkspace.mjs |
| $.current\_evidence[38].sha256 | string | 4ac32a83c019cba592b370fa3bfa5e5ae93a16360ed83ed6b826fa51f670b844 |
| $.current\_evidence[38].size\_bytes | number | 2051 |
| $.current\_evidence[39].path | string | scripts/deployment/lib/InputValidation.ts |
| $.current\_evidence[39].sha256 | string | 5814a9a0f5c042e882373e687cd6db662cec681134e0da2de710ffdb3c3e5646 |
| $.current\_evidence[39].size\_bytes | number | 1201 |
| $.current\_evidence[40].path | string | scripts/deployment/lib/ceremonyGateBindings.ts |
| $.current\_evidence[40].sha256 | string | cbe5781b2242dbcee853c06a92187abe39fa9185c44a48bf82467f85d7bb63ad |
| $.current\_evidence[40].size\_bytes | number | 30630 |
| $.current\_evidence[41].path | string | scripts/deployment/lib/deploymentBatch.ts |
| $.current\_evidence[41].sha256 | string | 6a8688510f3ca92dbaddd0004450b8f6503429d144303474aa75bddc3b576b83 |
| $.current\_evidence[41].size\_bytes | number | 99965 |
| $.current\_evidence[42].path | string | scripts/deployment/lib/mainnetAuthorityApproval.ts |
| $.current\_evidence[42].sha256 | string | 9dee164c5b82ad71a6f84b57a5eb6c61b9329bc4009f1413742c95970b50bab7 |
| $.current\_evidence[42].size\_bytes | number | 10899 |
| $.current\_evidence[43].path | string | scripts/deployment/lib/programAuthorityControl.ts |
| $.current\_evidence[43].sha256 | string | 1a95c4188587b92c4d979696b31476a9152621ff46f63701e878f1a3b0920da6 |
| $.current\_evidence[43].size\_bytes | number | 32965 |
| $.current\_evidence[44].path | string | scripts/deployment/lib/mainnetPlan.ts |
| $.current\_evidence[44].sha256 | string | eaae1b1620e4aeea0f9b4fcccf712a9b23f9c75f751ce8531c5fbcac968d62c9 |
| $.current\_evidence[44].size\_bytes | number | 46875 |
| $.current\_evidence[45].path | string | scripts/deployment/lib/squadsV4.ts |
| $.current\_evidence[45].sha256 | string | ed6d07ac5e046d1b6bfd182518046cd017c322fe20b5367149da01808d043f5f |
| $.current\_evidence[45].size\_bytes | number | 86366 |
| $.current\_evidence[46].path | string | scripts/deployment/lib/squadsV4AuthorityTransaction.ts |
| $.current\_evidence[46].sha256 | string | 8892130ba05131b48c8d47cc89b115788f57615342e0b4e91362b75b62d2c223 |
| $.current\_evidence[46].size\_bytes | number | 52689 |
| $.current\_evidence[47].path | string | scripts/evidence/ReleaseArtifactAttestation.mjs |
| $.current\_evidence[47].sha256 | string | 5d50247fcca20147c2feb2109e3981731fa2a994c1457c2c7a470f647ae382aa |
| $.current\_evidence[47].size\_bytes | number | 25876 |
| $.current\_evidence[48].path | string | scripts/evidence/ReleaseArtifactAttestation.d.mts |
| $.current\_evidence[48].sha256 | string | a9d574860acb65ec70ece6a87bdf795bd837e0d00b19d88cc19f328f922f8ac6 |
| $.current\_evidence[48].size\_bytes | number | 4849 |
| $.current\_evidence[49].path | string | scripts/evidence/WriteReleaseArtifactAttestation.mjs |
| $.current\_evidence[49].sha256 | string | 593d89eafc0409d6e4f4f9538053d92845c3bda25917ecff9ef1ea7683ff8b2d |
| $.current\_evidence[49].size\_bytes | number | 1249 |
| $.current\_evidence[50].path | string | scripts/evidence/ValidateReleaseArtifactAttestation.mjs |
| $.current\_evidence[50].sha256 | string | 6387b5b9b9fd9e653a2bcde13e5803e73bb2f50e6a68a2b216517713ccf531cf |
| $.current\_evidence[50].size\_bytes | number | 906 |
| $.current\_evidence[51].path | string | scripts/release/InitializeReleaseSigner.mjs |
| $.current\_evidence[51].sha256 | string | d6bceeed817b2f918797e343a3a0008b812d23b7f7541f371db7181609f3a030 |
| $.current\_evidence[51].size\_bytes | number | 2584 |
| $.current\_evidence[52].path | string | scripts/release/RunLocalProductionRelease.mjs |
| $.current\_evidence[52].sha256 | string | a50b96c0e56cbb9cbdd47b1bb4495aba8a6193735140b744f7b81de404ed4224 |
| $.current\_evidence[52].size\_bytes | number | 2294 |
| $.current\_evidence[53].path | string | scripts/release/RequireLiveDevnetEnabled.mjs |
| $.current\_evidence[53].sha256 | string | b77ff6258c1e65c2441dc7a811ba706f8066bcf7b7e9a775eb10f2e5d79fd373 |
| $.current\_evidence[53].size\_bytes | number | 1014 |
| $.current\_evidence[54].path | string | scripts/evidence/EvidenceSchema.mjs |
| $.current\_evidence[54].sha256 | string | f00c8f96588a24e7b3d546d21d1a484fbd46ca5ca2d7353f092b9c1c9ac4e982 |
| $.current\_evidence[54].size\_bytes | number | 5246 |
| $.current\_evidence[55].path | string | scripts/evidence/GeneratedArtifactInventory.mjs |
| $.current\_evidence[55].sha256 | string | 0ca509307cc922d523043fcb3c5cb3f3ae20b098e33d22f72b444d7ebdbf8388 |
| $.current\_evidence[55].size\_bytes | number | 1696 |
| $.current\_evidence[56].path | string | scripts/evidence/ReleaseEvidence.mjs |
| $.current\_evidence[56].sha256 | string | 23d0bb5d9560fbc1737891555e01a7643e691fee5191956f325bf109d424f64d |
| $.current\_evidence[56].size\_bytes | number | 18154 |
| $.current\_evidence[57].path | string | scripts/evidence/ReleaseTestReceipt.mjs |
| $.current\_evidence[57].sha256 | string | 19fa4877fc75abc2ca2015c6c489cf4b2055b94ab3273c2f0cb8a5ae62a6687d |
| $.current\_evidence[57].size\_bytes | number | 11082 |
| $.current\_evidence[58].path | string | scripts/evidence/SbfArtifactManifest.mjs |
| $.current\_evidence[58].sha256 | string | 2eb1c224a527290f9f72d9f15365b380c657b468079210f9a7110fc930ef04a9 |
| $.current\_evidence[58].size\_bytes | number | 13404 |
| $.current\_evidence[59].path | string | scripts/evidence/WriteGeneratedArtifactManifest.mjs |
| $.current\_evidence[59].sha256 | string | 4ca483af75d112c12b8b1b84eedb688d7528a061e472973e57cdfa9dc58e4cb3 |
| $.current\_evidence[59].size\_bytes | number | 916 |
| $.current\_evidence[60].path | string | scripts/formal\_verification/FormalVerificationGate.mjs |
| $.current\_evidence[60].sha256 | string | 05a8cd01aec03a02e3ba43e32e7c0afee7008d8a9e3bd62ed0353972049334b5 |
| $.current\_evidence[60].size\_bytes | number | 5003 |
| $.current\_evidence[61].path | string | scripts/mainnet/FinalizeProgramUpgradeAuthority.ts |
| $.current\_evidence[61].sha256 | string | 19faff3f1504b0954029f941f2d9fee73b1d0a950b31609b4f286067ee6273d2 |
| $.current\_evidence[61].size\_bytes | number | 47002 |
| $.current\_evidence[62].path | string | scripts/mainnet/InspectSquadsV4Owner.ts |
| $.current\_evidence[62].sha256 | string | f60020259f2753399ffbdb81f2a75165b8932def5517b7ef7c20b3df866f95c9 |
| $.current\_evidence[62].size\_bytes | number | 10182 |
| $.current\_evidence[63].path | string | scripts/mainnet/MainnetAuthorityCeremony.ts |
| $.current\_evidence[63].sha256 | string | ae126549ac11508c9f871299ccb49178a019b8ee56c1de1d7678a0b85d2b4905 |
| $.current\_evidence[63].size\_bytes | number | 55059 |
| $.current\_evidence[64].path | string | scripts/mainnet/MainnetFinalizeAuthorities.ts |
| $.current\_evidence[64].sha256 | string | 495afa8094d1e6c826e745198d27b8ff0c481c41a23114d26370f99814aaa2ec |
| $.current\_evidence[64].size\_bytes | number | 2290 |
| $.current\_evidence[65].path | string | scripts/mainnet/MainnetFinalizeProgramData.ts |
| $.current\_evidence[65].sha256 | string | af3e950a1de9f8b717d5c272a616ef26a89abe33f6084f9829943c1e7100d831 |
| $.current\_evidence[65].size\_bytes | number | 1875 |
| $.current\_evidence[66].path | string | scripts/mainnet/MainnetPreflight.ts |
| $.current\_evidence[66].sha256 | string | c39089704c279e2d9fea20ac06cce5a780b206eaa15cfd774209c0b51ab67ef2 |
| $.current\_evidence[66].size\_bytes | number | 21844 |
| $.current\_evidence[67].path | string | scripts/mainnet/SquadsV4AuthorityTransaction.ts |
| $.current\_evidence[67].sha256 | string | 1a2ed0a29d5b6023ab09609f1bd3705e127c68ee72ce1c435c05e383df2a1dd7 |
| $.current\_evidence[67].size\_bytes | number | 3756 |
| $.current\_evidence[68].path | string | scripts/mainnet/VerifyMainnetDeployment.ts |
| $.current\_evidence[68].sha256 | string | a89631649a29386e05ffc08b24951b770d5e12bca1cc879401435e79a48eaf4f |
| $.current\_evidence[68].size\_bytes | number | 46200 |
| $.current\_evidence[69].path | string | scripts/provenance/RepositoryProvenance.mjs |
| $.current\_evidence[69].sha256 | string | 78990799e309fef71cf1592885a07e76c6e104e635c5455c3ce5315bbd565e14 |
| $.current\_evidence[69].size\_bytes | number | 1510 |
| $.current\_evidence[70].path | string | scripts/provenance/SourceProvenance.mjs |
| $.current\_evidence[70].sha256 | string | e05957b9da2babcb937fa4f4e0b52f95db073c948b47a69618f3f3f3978445f0 |
| $.current\_evidence[70].size\_bytes | number | 6371 |
| $.current\_evidence[71].path | string | scripts/provenance/ValidateProductionSourceTree.mjs |
| $.current\_evidence[71].sha256 | string | 3d09143f442115dccd987be6b62c7d4e62c95109e31c607e4f2fdb7b36e62e8f |
| $.current\_evidence[71].size\_bytes | number | 2159 |
| $.current\_evidence[72].path | string | scripts/provenance/ValidateRepositoryProvenance.mjs |
| $.current\_evidence[72].sha256 | string | a936cd1a5c58f89602f315a0d3ed5b23c22b92383200dbb4d01bd1b5a196faaa |
| $.current\_evidence[72].size\_bytes | number | 958 |
| $.current\_evidence[73].path | string | scripts/provenance/WriteLocalSourceProvenance.mjs |
| $.current\_evidence[73].sha256 | string | 79ef9e8a9c6e9a62c01d2032a2ad3706632094b17df7b5c9da0b0f553c2d1d8c |
| $.current\_evidence[73].size\_bytes | number | 1810 |
| $.current\_evidence[74].path | string | scripts/provenance/WriteProductionSourceProvenance.mjs |
| $.current\_evidence[74].sha256 | string | 6d50d453add3b3379fa044022119d2b96232ed31d0e80eadee06bd06e77eee4a |
| $.current\_evidence[74].size\_bytes | number | 4337 |
| $.current\_evidence[75].path | string | scripts/provenance/WriteRepositoryProvenance.mjs |
| $.current\_evidence[75].sha256 | string | fa3b7c9f115f7d721dfe4a8543fb77a9a6e367b7f9b4137804897e4642482406 |
| $.current\_evidence[75].size\_bytes | number | 1436 |
| $.current\_evidence[76].path | string | scripts/README.md |
| $.current\_evidence[76].sha256 | string | 3274dfe5644cf0eda5a46dedcaa0b8bc9b6f7dae38a54ba8b20a0961f4d4b9b3 |
| $.current\_evidence[76].size\_bytes | number | 6054 |
| $.current\_evidence[77].path | string | scripts/release/IssuedTokenLaunchConfig.mjs |
| $.current\_evidence[77].sha256 | string | d2cc0de156544fb3a8618a0978eb79bb16774905aeffb7a462a21813bd95fe34 |
| $.current\_evidence[77].size\_bytes | number | 7033 |
| $.current\_evidence[78].path | string | scripts/release/RunLocalE2E.mjs |
| $.current\_evidence[78].sha256 | string | 1b68acb3e5d1eb5c0d8e9cc1c29fef8d2b722edfb3de89ff8b0f8d7668b68de6 |
| $.current\_evidence[78].size\_bytes | number | 6308 |
| $.current\_evidence[79].path | string | scripts/release/RunReleaseSuite.mjs |
| $.current\_evidence[79].sha256 | string | f3e8995efc8a33fe15535cf3ca523cb10d91240c1d113dc529425fd058d4bcd9 |
| $.current\_evidence[79].size\_bytes | number | 9696 |
| $.current\_evidence[80].path | string | scripts/release/SelectNetworkIdentity.mjs |
| $.current\_evidence[80].sha256 | string | e5c7520fa63817221e012aaf8b1a19926de38f328f84ebd02373e33b500ef94f |
| $.current\_evidence[80].size\_bytes | number | 6209 |
| $.current\_evidence[81].path | string | scripts/validation/ValidateAlignment.mjs |
| $.current\_evidence[81].sha256 | string | 806f9201e31282238631873a75ed38968cafda32c1c3ad880d90be3cf3bc9d9f |
| $.current\_evidence[81].size\_bytes | number | 55486 |
| $.current\_evidence[82].path | string | scripts/validation/ValidateArchiveHygiene.mjs |
| $.current\_evidence[82].sha256 | string | 053d775234eb9ebb604b65cdb737479ce386487539988caac1a329356ff6bedd |
| $.current\_evidence[82].size\_bytes | number | 8957 |
| $.current\_evidence[83].path | string | scripts/validation/ValidateAssuranceSurfaceCounts.mjs |
| $.current\_evidence[83].sha256 | string | 268ffb2eb39760120a8d368e5eeff8e3cf4b75c1605b806d6d965d89959a1296 |
| $.current\_evidence[83].size\_bytes | number | 8718 |
| $.current\_evidence[84].path | string | scripts/validation/ValidateGeneratedTreeClean.mjs |
| $.current\_evidence[84].sha256 | string | 2b3472c9af4aa028a80d342f5821ca4eac0b3249dfba67fafea4e86cfb44541e |
| $.current\_evidence[84].size\_bytes | number | 4361 |
| $.current\_evidence[85].path | string | scripts/validation/ValidateMainnetRuntimeEvidence.mjs |
| $.current\_evidence[85].sha256 | string | 92eac126906b31b04011bc0803ab56b0465aef517ac1f583ae58cef2ff31dd5b |
| $.current\_evidence[85].size\_bytes | number | 234077 |
| $.current\_evidence[86].path | string | scripts/validation/ValidateNetworkIdentity.mjs |
| $.current\_evidence[86].sha256 | string | bcadc14f078f35d82c227700fcc78aafcebe085210c258633c52b678552e969d |
| $.current\_evidence[86].size\_bytes | number | 10137 |
| $.current\_evidence[87].path | string | scripts/validation/ValidateNoEnvironmentConfiguration.mjs |
| $.current\_evidence[87].sha256 | string | 580db49220a7407db765b59edbe3f2f5a2e68921d05355efb87e414c401e7b83 |
| $.current\_evidence[87].size\_bytes | number | 4739 |
| $.current\_evidence[88].path | string | scripts/validation/ValidateReleaseReadiness.mjs |
| $.current\_evidence[88].sha256 | string | 76fd2bb515d53d224cf05f770faf225a350180bb41221a7a5ad3c497ec2fb1a1 |
| $.current\_evidence[88].size\_bytes | number | 5484 |
| $.current\_evidence[89].path | string | tests/cross\_chain/cross\_chain\_attestation\_merkle.json |
| $.current\_evidence[89].sha256 | string | e35b36aea37edbc1b77ec021831d2f8f81014790852f908cda989bf1bc1e5a37 |
| $.current\_evidence[89].size\_bytes | number | 1263 |
| $.current\_evidence[90].path | string | tests/cross\_chain/cross\_chain\_merkle.test.ts |
| $.current\_evidence[90].sha256 | string | 7658bff1684a82a937ca4d390730c2b84947cd5fa2dcc80f46a12395a3061024 |
| $.current\_evidence[90].size\_bytes | number | 7245 |
| $.current\_evidence[91].path | string | tests/e2e/23\_module\_admin\_only\_gate.test.ts |
| $.current\_evidence[91].sha256 | string | cd6927bdeb8cfeacfb6e1dddbe76c40e7891c94169fe7da9492d0b667700ae49 |
| $.current\_evidence[91].size\_bytes | number | 7814 |
| $.current\_evidence[92].path | string | tests/e2e/36\_cross\_chain\_expiry\_reclaim.test.ts |
| $.current\_evidence[92].sha256 | string | b3fd46639b6e003bf779317fcfe2fdabf1b3853fccf6dd5556343f0fb551cfa5 |
| $.current\_evidence[92].size\_bytes | number | 66232 |
| $.current\_evidence[93].path | string | tests/unit/deployment\_batch.test.ts |
| $.current\_evidence[93].sha256 | string | 484dcfc9d1301c2559462f080b769c7c9c2643ffe01d1a8134207081e8b228c9 |
| $.current\_evidence[93].size\_bytes | number | 23087 |
| $.current\_evidence[94].path | string | tests/unit/evidence\_schema\_refactor.test.mjs |
| $.current\_evidence[94].sha256 | string | e471ecd10f1242f3505e9016d3f125665e71636121ad9fa6238e0c97ae37206a |
| $.current\_evidence[94].size\_bytes | number | 7620 |
| $.current\_evidence[95].path | string | tests/unit/formal\_verification\_pipeline.test.ts |
| $.current\_evidence[95].sha256 | string | 6f4ae15dcfa80a185cbe99b77c7010fbc2b90c3e4bf627cd9beec3b839afb79e |
| $.current\_evidence[95].size\_bytes | number | 15717 |
| $.current\_evidence[96].path | string | tests/unit/local\_e2e\_profile.test.ts |
| $.current\_evidence[96].sha256 | string | 05fcdca1e10ca3b5ab3753b863949b61ade0473a5584fbb107b4d32f65df82f6 |
| $.current\_evidence[96].size\_bytes | number | 6936 |
| $.current\_evidence[97].path | string | tests/unit/mainnet\_authority\_approval.test.ts |
| $.current\_evidence[97].sha256 | string | 15e89c5c211666c8ff3afc0ad2471ff147ed3bcb078c52f064433c44ab127530 |
| $.current\_evidence[97].size\_bytes | number | 6904 |
| $.current\_evidence[98].path | string | tests/unit/mainnet\_plan.test.ts |
| $.current\_evidence[98].sha256 | string | 4ce1b07396efe840e36526a4a5ec859c2a4cdc7e8cc213f0ede2363e07283b05 |
| $.current\_evidence[98].size\_bytes | number | 11273 |
| $.current\_evidence[99].path | string | tests/unit/network\_identity\_separation.test.ts |
| $.current\_evidence[99].sha256 | string | c2e7f411f43dc1abcbddbd7c952b92a4eb99e57be792e628da4b7573e8415125 |
| $.current\_evidence[99].size\_bytes | number | 2897 |
| $.current\_evidence[100].path | string | tests/unit/prelaunch\_release\_gates.test.ts |
| $.current\_evidence[100].sha256 | string | e2b6fe0b59f8e4d3612d81badcbc0d1f46618cc65c9e315d21f1569d0d919cab |
| $.current\_evidence[100].size\_bytes | number | 6628 |
| $.current\_evidence[101].path | string | tests/unit/preproduction\_assurance\_regressions.test.ts |
| $.current\_evidence[101].sha256 | string | 44211fe81ed7f1bfaf8b080001c06cc7500cda76cf4d4904003cf4cb547230e4 |
| $.current\_evidence[101].size\_bytes | number | 21486 |
| $.current\_evidence[102].path | string | tests/unit/program\_authority\_control.test.ts |
| $.current\_evidence[102].sha256 | string | e21438ab6042b869648b787190ec348fed3504d9315fbe09999fdb4ead8ac23b |
| $.current\_evidence[102].size\_bytes | number | 3279 |
| $.current\_evidence[103].path | string | tests/unit/sbf\_artifact\_manifest.test.ts |
| $.current\_evidence[103].sha256 | string | c190c28b384df74df90c675109514c0df8db4fdc59e611d375cf6acfd67da6d5 |
| $.current\_evidence[103].size\_bytes | number | 12012 |
| $.current\_evidence[104].path | string | tests/unit/script\_architecture\_refactor.test.mjs |
| $.current\_evidence[104].sha256 | string | a472e011e06f851cb15e2c74855c842b589d5b17b212792e64a9f4db848bd6de |
| $.current\_evidence[104].size\_bytes | number | 6303 |
| $.current\_evidence[105].path | string | tests/unit/provenance\_pipeline.test.mjs |
| $.current\_evidence[105].sha256 | string | 09c7ce4dad8e698fde27a07e6198e6807b28d09e086044e04b5840c7628a23dd |
| $.current\_evidence[105].size\_bytes | number | 14424 |
| $.current\_evidence[106].path | string | tests/unit/release\_artifact\_attestation.test.mjs |
| $.current\_evidence[106].sha256 | string | 1dc703636486e7c7f32f99192ef8085175b6d29be7c90da8ffac2dff0e60df98 |
| $.current\_evidence[106].size\_bytes | number | 5908 |
| $.current\_evidence[107].path | string | tests/unit/release\_runtime\_hardening.test.mjs |
| $.current\_evidence[107].sha256 | string | 8ac242f65527b071dfb9cb391dcb0e49c09adcca4f9fe376dc1af4176170c7cf |
| $.current\_evidence[107].size\_bytes | number | 8622 |
| $.current\_evidence[108].path | string | tests/unit/source\_provenance\_writer.test.mjs |
| $.current\_evidence[108].sha256 | string | c128fc6f4ac5006e1efc739ef998cda81ff8f74d5bd6438cd20a1bcfdc7a331f |
| $.current\_evidence[108].size\_bytes | number | 5088 |
| $.current\_evidence[109].path | string | tests/unit/squads\_v4\_multisig.test.ts |
| $.current\_evidence[109].sha256 | string | cdc22173414ddb99bae455326bdce2fcbf14b753d0578e8b5bc99b819cfad336 |
| $.current\_evidence[109].size\_bytes | number | 37973 |
| $.current\_evidence[110].path | string | tests/unit/squads\_v4\_multisig\_source.test.mjs |
| $.current\_evidence[110].sha256 | string | dc4e61f16fbd28e60ea52c64ca2f1a40a746c330fbfa42850cff268390385964 |
| $.current\_evidence[110].size\_bytes | number | 16599 |
| $.current\_evidence[111].path | string | vendor/squads-v4/package.json |
| $.current\_evidence[111].sha256 | string | 18e55b6c3e650c74f45c182988c154c62a5d699758c7be9883f0613eda86f062 |
| $.current\_evidence[111].size\_bytes | number | 206 |
| $.manifest | string | audits/MANIFEST.sha256 |
| $.manifest\_sha256 | string | 4b2b9ff300856ee311b365d7f33ca1c7f2125ed012f360218f3194ff044acd76 |
| $.assessed\_tree.binding | string | sha256-of-sorted-sha256-manifest-v1 |
| $.assessed\_tree.source\_tree\_sha256 | string | 6dd07e397ed211b24d9060bdd614cfe424fb4aa79640bf348ba8756569dc7c9a |
| $.assessed\_tree.included\_file\_count | number | 882 |
| $.revision\_note | string | Audit evidence regenerated from canonical Git index or clean committed HEAD blobs after replacing hosted release assumptions with a local clean-commit production runner and exact offline Ed25519 subject attestation; separating tracked pending formal status from machine-generated release results; enforcing independent RPC provider identities and HTTPS ceremony endpoints; binding the attestation digest into preflight and every downstream ceremony gate; rejecting devnet aggregate writes until live execution is explicitly enabled; hardening Upgradeable Loader state-tag and executable checks; protecting staging, mainnet, and release-private runtime paths; adding local workspace preparation; retaining prospective-index and committed-HEAD provenance validation; and integrating a checksum-bound Squads v4 client with four independent role multisigs, exact 3-of-5/3-of-5/1-of-5/1-of-5 thresholds, a Squads timelock only for ProgramData, dual-RPC policy verification, resumable proposal execution, and a vault control proof before the irreversible ProgramData authority transfer. Runtime, SBF, LiteSVM, formal proof, release-receipt, vendor-source, authorised legal, live Squads-account, and authority-ceremony evidence remain independently freshness-gated. |


### Formal readiness receipt - artifacts/qed-readiness.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | formal-readiness-receipt |
| Source path | artifacts/qed-readiness.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/assurance/qed-readiness.json |
| Media type | application/json |
| Report detail | full |
| Size | 9145 bytes |
| SHA-256 | 0162e2f9bdb6217b9de030c4e79f3e5442c461ba6d6d85b037a735cd0d1d6232 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.raw\_exit\_status | number | 2 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.generated\_at | string | 2026-07-30T17:11:46.782Z |
| $.qedgen\_version | string | qedgen 2.42.0 |
| $.canonical\_idl\_sha256 | string | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |
| $.adapted\_idl\_sha256 | string | 432e0a4b5d4330df52b5759417cd7edf07e514c8e71892e64ff179f989d9f7e4 |
| $.baseline\_sha256 | string | 26bf025d6170d256ed11d8b41683fe81732c2df4ee72f18acc01ace408e8258e |
| $.finding\_counts.P001 | number | 23 |
| $.finding\_counts.P004 | number | 54 |
| $.finding\_counts.P006 | number | 3 |
| $.finding\_fingerprints[0] | string | P001:account:AssetConfig:version |
| $.finding\_fingerprints[1] | string | P001:account:AssetPauseState:version |
| $.finding\_fingerprints[2] | string | P001:account:AuthorityTransfer:version |
| $.finding\_fingerprints[3] | string | P001:account:BasicFreezeRecord:version |
| $.finding\_fingerprints[4] | string | P001:account:ChanceryConfig:version |
| $.finding\_fingerprints[5] | string | P001:account:CrossChainSignerSet:version |
| $.finding\_fingerprints[6] | string | P001:account:EvidencePolicy:version |
| $.finding\_fingerprints[7] | string | P001:account:FeePolicy:version |
| $.finding\_fingerprints[8] | string | P001:account:IssuedTokenControl:version |
| $.finding\_fingerprints[9] | string | P001:account:LegacyMigrationConfig:version |
| $.finding\_fingerprints[10] | string | P001:account:LimitPolicy:version |
| $.finding\_fingerprints[11] | string | P001:account:ModuleActivationState:version |
| $.finding\_fingerprints[12] | string | P001:account:OutboundReclaimRecord:version |
| $.finding\_fingerprints[13] | string | P001:account:PathwayPolicy:version |
| $.finding\_fingerprints[14] | string | P001:account:PauseState:version |
| $.finding\_fingerprints[15] | string | P001:account:PendingConfigChange:version |
| $.finding\_fingerprints[16] | string | P001:account:PermissionRecord:version |
| $.finding\_fingerprints[17] | string | P001:account:RemoteDomainPolicy:version |
| $.finding\_fingerprints[18] | string | P001:account:RemoteNonce:version |
| $.finding\_fingerprints[19] | string | P001:account:ReserveDestination:version |
| $.finding\_fingerprints[20] | string | P001:account:SettlementIntent:version |
| $.finding\_fingerprints[21] | string | P001:account:SettlementPolicy:version |
| $.finding\_fingerprints[22] | string | P001:account:UsageWindow:version |
| $.finding\_fingerprints[23] | string | P004:event:AssetConfigUpdated:discriminator |
| $.finding\_fingerprints[24] | string | P004:event:AssetExtensionRefreshed:discriminator |
| $.finding\_fingerprints[25] | string | P004:event:AssetModeChanged:discriminator |
| $.finding\_fingerprints[26] | string | P004:event:AssetRegistered:discriminator |
| $.finding\_fingerprints[27] | string | P004:event:AuthorityTransferAccepted:discriminator |
| $.finding\_fingerprints[28] | string | P004:event:AuthorityTransferCancelled:discriminator |
| $.finding\_fingerprints[29] | string | P004:event:AuthorityTransferProposed:discriminator |
| $.finding\_fingerprints[30] | string | P004:event:BasicTokenFreeze:discriminator |
| $.finding\_fingerprints[31] | string | P004:event:BasicTokenThaw:discriminator |
| $.finding\_fingerprints[32] | string | P004:event:ChanceryInitialized:discriminator |
| $.finding\_fingerprints[33] | string | P004:event:ConfigChangeAccepted:discriminator |
| $.finding\_fingerprints[34] | string | P004:event:ConfigChangeCancelled:discriminator |
| $.finding\_fingerprints[35] | string | P004:event:ConfigChangeExpired:discriminator |
| $.finding\_fingerprints[36] | string | P004:event:ConfigChangeProposed:discriminator |
| $.finding\_fingerprints[37] | string | P004:event:CrossChainInboundConsumed:discriminator |
| $.finding\_fingerprints[38] | string | P004:event:CrossChainInboundExpired:discriminator |
| $.finding\_fingerprints[39] | string | P004:event:CrossChainOutboundEmitted:discriminator |
| $.finding\_fingerprints[40] | string | P004:event:CrossChainOutboundReclaimed:discriminator |
| $.finding\_fingerprints[41] | string | P004:event:CrossChainSignerSetRegistered:discriminator |
| $.finding\_fingerprints[42] | string | P004:event:CrossChainSignerSetRotated:discriminator |
| $.finding\_fingerprints[43] | string | P004:event:EvidencePolicyRegistered:discriminator |
| $.finding\_fingerprints[44] | string | P004:event:EvidencePolicyUpdated:discriminator |
| $.finding\_fingerprints[45] | string | P004:event:FeePolicyRegistered:discriminator |
| $.finding\_fingerprints[46] | string | P004:event:FeePolicyUpdated:discriminator |
| $.finding\_fingerprints[47] | string | P004:event:IssuedTokenControlChange:discriminator |
| $.finding\_fingerprints[48] | string | P004:event:IssuedTokenControlInitialized:discriminator |
| $.finding\_fingerprints[49] | string | P004:event:IssuedTokenDeploymentVerified:discriminator |
| $.finding\_fingerprints[50] | string | P004:event:IssuedTokenExtensionObservationRefreshed:discriminator |
| $.finding\_fingerprints[51] | string | P004:event:LegacyMigration:discriminator |
| $.finding\_fingerprints[52] | string | P004:event:LegacyMigrationEnabled:discriminator |
| $.finding\_fingerprints[53] | string | P004:event:LimitPolicyRegistered:discriminator |
| $.finding\_fingerprints[54] | string | P004:event:LimitPolicyUpdated:discriminator |
| $.finding\_fingerprints[55] | string | P004:event:ModuleActivationStateInitialized:discriminator |
| $.finding\_fingerprints[56] | string | P004:event:ModuleStatusChanged:discriminator |
| $.finding\_fingerprints[57] | string | P004:event:PathwayPolicyRegistered:discriminator |
| $.finding\_fingerprints[58] | string | P004:event:PathwayPolicyUpdated:discriminator |
| $.finding\_fingerprints[59] | string | P004:event:PathwayStatusChanged:discriminator |
| $.finding\_fingerprints[60] | string | P004:event:PauseStateChange:discriminator |
| $.finding\_fingerprints[61] | string | P004:event:PermissionRevoked:discriminator |
| $.finding\_fingerprints[62] | string | P004:event:PermissionUpserted:discriminator |
| $.finding\_fingerprints[63] | string | P004:event:RemoteDomainPauseRelaxed:discriminator |
| $.finding\_fingerprints[64] | string | P004:event:RemoteDomainPolicyRegistered:discriminator |
| $.finding\_fingerprints[65] | string | P004:event:RemoteDomainPolicyUpdated:discriminator |
| $.finding\_fingerprints[66] | string | P004:event:ReserveDestinationRegistered:discriminator |
| $.finding\_fingerprints[67] | string | P004:event:ReserveDestinationStatusChanged:discriminator |
| $.finding\_fingerprints[68] | string | P004:event:ReserveWithdrawal:discriminator |
| $.finding\_fingerprints[69] | string | P004:event:SettlementIntentCancelled:discriminator |
| $.finding\_fingerprints[70] | string | P004:event:SettlementIntentCreated:discriminator |
| $.finding\_fingerprints[71] | string | P004:event:SettlementIntentExpired:discriminator |
| $.finding\_fingerprints[72] | string | P004:event:SettlementMint:discriminator |
| $.finding\_fingerprints[73] | string | P004:event:SettlementPolicyRegistered:discriminator |
| $.finding\_fingerprints[74] | string | P004:event:SettlementRedeem:discriminator |
| $.finding\_fingerprints[75] | string | P004:event:UsageWindowInitialized:discriminator |
| $.finding\_fingerprints[76] | string | P004:event:UsageWindowRolled:discriminator |
| $.finding\_fingerprints[77] | string | P006:instruction:close\_expired\_config\_change:instruction-missing-signer+permissionless crank |
| $.finding\_fingerprints[78] | string | P006:instruction:close\_expired\_settlement\_intent:instruction-missing-signer+permissionless crank |
| $.finding\_fingerprints[79] | string | P006:instruction:expire\_inbound\_message:instruction-missing-signer+permissionless crank |
| $.required\_zero\_findings[0] | string | P002 |
| $.accepted\_findings.P001.entity\_kind | string | account |
| $.accepted\_findings.P001.required\_terms[0] | string | version |
| $.accepted\_findings.P001.entities[0] | string | AssetConfig |
| $.accepted\_findings.P001.entities[1] | string | AssetPauseState |
| $.accepted\_findings.P001.entities[2] | string | AuthorityTransfer |
| $.accepted\_findings.P001.entities[3] | string | BasicFreezeRecord |
| $.accepted\_findings.P001.entities[4] | string | ChanceryConfig |
| $.accepted\_findings.P001.entities[5] | string | CrossChainSignerSet |
| $.accepted\_findings.P001.entities[6] | string | EvidencePolicy |
| $.accepted\_findings.P001.entities[7] | string | FeePolicy |
| $.accepted\_findings.P001.entities[8] | string | IssuedTokenControl |
| $.accepted\_findings.P001.entities[9] | string | LegacyMigrationConfig |
| $.accepted\_findings.P001.entities[10] | string | LimitPolicy |
| $.accepted\_findings.P001.entities[11] | string | ModuleActivationState |
| $.accepted\_findings.P001.entities[12] | string | OutboundReclaimRecord |
| $.accepted\_findings.P001.entities[13] | string | PathwayPolicy |
| $.accepted\_findings.P001.entities[14] | string | PauseState |
| $.accepted\_findings.P001.entities[15] | string | PendingConfigChange |
| $.accepted\_findings.P001.entities[16] | string | PermissionRecord |
| $.accepted\_findings.P001.entities[17] | string | RemoteDomainPolicy |
| $.accepted\_findings.P001.entities[18] | string | RemoteNonce |
| $.accepted\_findings.P001.entities[19] | string | ReserveDestination |
| $.accepted\_findings.P001.entities[20] | string | SettlementIntent |
| $.accepted\_findings.P001.entities[21] | string | SettlementPolicy |
| $.accepted\_findings.P001.entities[22] | string | UsageWindow |
| $.accepted\_findings.P004.entity\_kind | string | event |
| $.accepted\_findings.P004.required\_terms[0] | string | discriminator |
| $.accepted\_findings.P004.entities[0] | string | AssetRegistered |
| $.accepted\_findings.P004.entities[1] | string | AssetConfigUpdated |
| $.accepted\_findings.P004.entities[2] | string | AssetModeChanged |
| $.accepted\_findings.P004.entities[3] | string | AssetExtensionRefreshed |
| $.accepted\_findings.P004.entities[4] | string | AuthorityTransferProposed |
| $.accepted\_findings.P004.entities[5] | string | AuthorityTransferAccepted |
| $.accepted\_findings.P004.entities[6] | string | AuthorityTransferCancelled |
| $.accepted\_findings.P004.entities[7] | string | ChanceryInitialized |
| $.accepted\_findings.P004.entities[8] | string | ModuleActivationStateInitialized |
| $.accepted\_findings.P004.entities[9] | string | ConfigChangeProposed |
| $.accepted\_findings.P004.entities[10] | string | ConfigChangeAccepted |
| $.accepted\_findings.P004.entities[11] | string | ConfigChangeCancelled |
| $.accepted\_findings.P004.entities[12] | string | ConfigChangeExpired |
| $.accepted\_findings.P004.entities[13] | string | RemoteDomainPolicyRegistered |
| $.accepted\_findings.P004.entities[14] | string | RemoteDomainPolicyUpdated |
| $.accepted\_findings.P004.entities[15] | string | RemoteDomainPauseRelaxed |
| $.accepted\_findings.P004.entities[16] | string | CrossChainSignerSetRegistered |
| $.accepted\_findings.P004.entities[17] | string | CrossChainSignerSetRotated |
| $.accepted\_findings.P004.entities[18] | string | CrossChainOutboundEmitted |
| $.accepted\_findings.P004.entities[19] | string | CrossChainInboundConsumed |
| $.accepted\_findings.P004.entities[20] | string | CrossChainInboundExpired |
| $.accepted\_findings.P004.entities[21] | string | CrossChainOutboundReclaimed |
| $.accepted\_findings.P004.entities[22] | string | EvidencePolicyRegistered |
| $.accepted\_findings.P004.entities[23] | string | EvidencePolicyUpdated |
| $.accepted\_findings.P004.entities[24] | string | FeePolicyRegistered |
| $.accepted\_findings.P004.entities[25] | string | FeePolicyUpdated |
| $.accepted\_findings.P004.entities[26] | string | IssuedTokenControlInitialized |
| $.accepted\_findings.P004.entities[27] | string | IssuedTokenDeploymentVerified |
| $.accepted\_findings.P004.entities[28] | string | IssuedTokenControlChange |
| $.accepted\_findings.P004.entities[29] | string | BasicTokenFreeze |
| $.accepted\_findings.P004.entities[30] | string | BasicTokenThaw |
| $.accepted\_findings.P004.entities[31] | string | IssuedTokenExtensionObservationRefreshed |
| $.accepted\_findings.P004.entities[32] | string | LimitPolicyRegistered |
| $.accepted\_findings.P004.entities[33] | string | UsageWindowInitialized |
| $.accepted\_findings.P004.entities[34] | string | UsageWindowRolled |
| $.accepted\_findings.P004.entities[35] | string | LimitPolicyUpdated |
| $.accepted\_findings.P004.entities[36] | string | LegacyMigrationEnabled |
| $.accepted\_findings.P004.entities[37] | string | LegacyMigration |
| $.accepted\_findings.P004.entities[38] | string | ModuleStatusChanged |
| $.accepted\_findings.P004.entities[39] | string | PathwayPolicyRegistered |
| $.accepted\_findings.P004.entities[40] | string | PathwayPolicyUpdated |
| $.accepted\_findings.P004.entities[41] | string | PathwayStatusChanged |
| $.accepted\_findings.P004.entities[42] | string | PauseStateChange |
| $.accepted\_findings.P004.entities[43] | string | PermissionUpserted |
| $.accepted\_findings.P004.entities[44] | string | PermissionRevoked |
| $.accepted\_findings.P004.entities[45] | string | ReserveDestinationRegistered |
| $.accepted\_findings.P004.entities[46] | string | ReserveDestinationStatusChanged |
| $.accepted\_findings.P004.entities[47] | string | ReserveWithdrawal |
| $.accepted\_findings.P004.entities[48] | string | SettlementPolicyRegistered |
| $.accepted\_findings.P004.entities[49] | string | SettlementIntentCreated |
| $.accepted\_findings.P004.entities[50] | string | SettlementIntentExpired |
| $.accepted\_findings.P004.entities[51] | string | SettlementIntentCancelled |
| $.accepted\_findings.P004.entities[52] | string | SettlementMint |
| $.accepted\_findings.P004.entities[53] | string | SettlementRedeem |
| $.accepted\_findings.P006.entity\_kind | string | instruction |
| $.accepted\_findings.P006.required\_terms[0] | string | instruction-missing-signer |
| $.accepted\_findings.P006.required\_terms[1] | string | permissionless crank |
| $.accepted\_findings.P006.entities[0] | string | close\_expired\_config\_change |
| $.accepted\_findings.P006.entities[1] | string | close\_expired\_settlement\_intent |
| $.accepted\_findings.P006.entities[2] | string | expire\_inbound\_message |
| $.p002\_closed | boolean | true |
| $.raw\_exit\_status | number | 2 |


### Formal verification evidence - artifacts/formal-verification-evidence.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | formal-verification-evidence |
| Source path | artifacts/formal-verification-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/assurance/formal-verification-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 13820 bytes |
| SHA-256 | 718cc7fdb042b59867b8e9cf6eefad12ff18dac4ec4d6a7f56704aa9efb61a83 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.hash\_algorithm | string | sha256 |
| $.generated\_at | string | 2026-07-30T17:11:46.887Z |
| $.model\_revision | string | 2026-07-23-findings-final-remediation-preproduction |
| $.qedgen\_version | string | qedgen 2.42.0 |
| $.lean\_version | string | Lean (version 4.30.0, x86\_64-unknown-linux-gnu, commit d024af099ca4bf2c86f649261ebf59565dc8c622, Release) |
| $.lake\_version | string | Lake version 5.0.0-src+d024af0 (Lean version 4.30.0) |
| $.inputs.qedspec | string | f85c3d980267cf80675787d968f38d0cd1c48f2cddc5b26619534a98fe9851af |
| $.inputs.specRaw | string | 80f0e69cd1e7866b87a48e5fe0c34630be9c8ad28a53560d2c32264654e20a9a |
| $.inputs.specLean | string | 4413a9de2c2026f741d20d755f7d3bc87225c51746cc91b32a4352b44827d49c |
| $.inputs.proofsLean | string | e5f9e29949c1d671fa9697467ae60c2a3004ddc28c4c2933d5f1e6a44871550d |
| $.inputs.proofSurfaceManifest | string | c4ee58fd3216b34d75eb99a4995fb2246c1e018ef035cfe0ac3cc84bbff7b855 |
| $.inputs.proof\_surface | string | c4ee58fd3216b34d75eb99a4995fb2246c1e018ef035cfe0ac3cc84bbff7b855 |
| $.inputs.patchSpec | string | fbdb1473fcedc66082e0b4376ef1df58d663217757d0214a92658a21a183f524 |
| $.inputs.patchSpec2 | string | a5fb2fa9f301a286c8ca2307b5d64de3a06f0452996d9a8d952a3a5a0927c365 |
| $.inputs.makefile | string | 9c24a1754af02d2adad85e796183f0924a3f8cbca36ea82277f0cc7bb4dcfb88 |
| $.inputs.leanToolchain | string | 54727eec5cba149c18842e6deb5c41b369d66455c93ce135d7d5347c782b2325 |
| $.inputs.toolchainPins | string | d81621c05395558eeeac4702357cb0d15267a09233c25cb9b20e572e5d02caa5 |
| $.inputs.lakeManifest | string | 033998eb392f1c65e71aa5ecb839728a3ec0a108534538b44097862852aca775 |
| $.inputs.lakefile | string | ab6c9cc3b6ceb50d4d04c68f522a32ad4865c9c16c9f6bc003fc9e44c0b7b7d7 |
| $.inputs.checkBaseline | string | 0d654e183becca43f87fbc050823acf8c50d06d5e779e8283c53c3e4b01e2b9e |
| $.inputs.readinessBaseline | string | 26bf025d6170d256ed11d8b41683fe81732c2df4ee72f18acc01ace408e8258e |
| $.inputs.proofSurfaceChecker | string | 07e1c72632e0913ebe18ef3030c568edf46f8cea86bd4303d3b958d86b20fc46 |
| $.inputs.obligationReconciler | string | 1d41b8e4f9118a55ade1d63415d152bf38a568329499fb7901b65de626ffefd8 |
| $.inputs.results | string | c034589e5d115d24db6546ac7ffafdce87dd2607cd7ece8bb1ca84f3cdbb0cb7 |
| $.inputs.formalVerificationReceiptMarkdown | string | c034589e5d115d24db6546ac7ffafdce87dd2607cd7ece8bb1ca84f3cdbb0cb7 |
| $.inputs.historicalResults | string | 669a3161d0102d428d3f1cc5061c373d62cbf4bc10594aa56f97e89f3bc20e7e |
| $.inputs.canonicalIdl | string | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |
| $.inputs.proofSurfaceReader | string | 85fad1b2377c59a5e88f44f855debe49a771ec1dd21c25956c1dda6a62d1eda2 |
| $.inputs.modelParityValidator | string | 1c5ea1c7fa5f5e54feedeec95dcb23c8a9cc46f04ab6c0023105d4c03c353459 |
| $.inputs.remediationParityValidator | string | 6c1a2554b446a45f9407680b32039e133497bef1d905010dc2bd7a5cf0aec2c8 |
| $.inputs.resultsWriter | string | edb73349897918e61b781dda35db954929fa19220e2a02f9ee0d548b72fa6998 |
| $.inputs.gateLibrary | string | 05a8cd01aec03a02e3ba43e32e7c0afee7008d8a9e3bd62ed0353972049334b5 |
| $.inputs.gateRunner | string | 95d6eb5d04f090f69f18f44f1d1667cf0354ee692d7ad99ccea4f5e0ffa0bb73 |
| $.inputs.commandRunner | string | 48ab740a8a214a9ca2de701aa6049cf8546f0e38535f200b98b6f60022224e9f |
| $.inputs.evidenceWriter | string | 27ba43ce999819b6117041fa622b9ac49041f05cc6e4752536ea554191c88831 |
| $.inputs.evidenceValidator | string | 40f7e8802a62c898ddac6f9d9e734112302d142446353d0ccfa0eb7fe3c5e00a |
| $.inputs.formalPipelineTests | string | 6f4ae15dcfa80a185cbe99b77c7010fbc2b90c3e4bf627cd9beec3b839afb79e |
| $.inputs.formalProofSurfaceTests | string | cecbd7f8537a2a6bb335bfbeb44844eb12accfbd818fe62f4a4a70148a21b585 |
| $.inputs.assuranceRegressionTests | string | 44211fe81ed7f1bfaf8b080001c06cc7500cda76cf4d4904003cf4cb547230e4 |
| $.inputs.formalRemediationTests | string | 107b00fec3817484b005fba05445944267c79453a509520b3559a5c13c6c8bc8 |
| $.inputs.executionReceipt | string | 251e5d289c7da6de60f4348455d6a00b60d77d2db849a898942fc8790aa2c1ab |
| $.inputs.formalTree | string | bf066a6b68f16a44940ae2fbec3dfec2441a7fba1e91ab36fd759ee07bac5681 |
| $.inputs.formalScriptsTree | string | e8499fbe2d480366f1627c44e6415be0af6a39646a4865d333510f1450bd9a09 |
| $.inputs.formalSourceTree | string | bf066a6b68f16a44940ae2fbec3dfec2441a7fba1e91ab36fd759ee07bac5681 |
| $.inputs.formalPipelineTree | string | e8499fbe2d480366f1627c44e6415be0af6a39646a4865d333510f1450bd9a09 |
| $.inputs.formalCoreTree | string | bf13857279d178bfb0df1f593941f20f8c5d4e4e75358b26485038508de224c8 |
| $.inputs.programSourceTree | string | 93426ab57b79a1f5cb25f14bbf578f4f3a096eb0575789b1ece7c24b71dc630d |
| $.inputs.specificationTree | string | 2297ddccd041dcea12384c5ddac9db344b606902b50add2b71bf93d7bf0b4fb8 |
| $.inputs.formalUnitTests | string | ff0e39daac3970765cfd63a90f4b45b581dee7485e0b3be3758a39c6bca290cf |
| $.readiness.path | string | artifacts/qed-readiness.json |
| $.readiness.sha256 | string | 0162e2f9bdb6217b9de030c4e79f3e5442c461ba6d6d85b037a735cd0d1d6232 |
| $.readiness.p002\_closed | boolean | true |
| $.readiness.finding\_counts.P001 | number | 23 |
| $.readiness.finding\_counts.P004 | number | 54 |
| $.readiness.finding\_counts.P006 | number | 3 |
| $.readiness.finding\_fingerprints[0] | string | P001:account:AssetConfig:version |
| $.readiness.finding\_fingerprints[1] | string | P001:account:AssetPauseState:version |
| $.readiness.finding\_fingerprints[2] | string | P001:account:AuthorityTransfer:version |
| $.readiness.finding\_fingerprints[3] | string | P001:account:BasicFreezeRecord:version |
| $.readiness.finding\_fingerprints[4] | string | P001:account:ChanceryConfig:version |
| $.readiness.finding\_fingerprints[5] | string | P001:account:CrossChainSignerSet:version |
| $.readiness.finding\_fingerprints[6] | string | P001:account:EvidencePolicy:version |
| $.readiness.finding\_fingerprints[7] | string | P001:account:FeePolicy:version |
| $.readiness.finding\_fingerprints[8] | string | P001:account:IssuedTokenControl:version |
| $.readiness.finding\_fingerprints[9] | string | P001:account:LegacyMigrationConfig:version |
| $.readiness.finding\_fingerprints[10] | string | P001:account:LimitPolicy:version |
| $.readiness.finding\_fingerprints[11] | string | P001:account:ModuleActivationState:version |
| $.readiness.finding\_fingerprints[12] | string | P001:account:OutboundReclaimRecord:version |
| $.readiness.finding\_fingerprints[13] | string | P001:account:PathwayPolicy:version |
| $.readiness.finding\_fingerprints[14] | string | P001:account:PauseState:version |
| $.readiness.finding\_fingerprints[15] | string | P001:account:PendingConfigChange:version |
| $.readiness.finding\_fingerprints[16] | string | P001:account:PermissionRecord:version |
| $.readiness.finding\_fingerprints[17] | string | P001:account:RemoteDomainPolicy:version |
| $.readiness.finding\_fingerprints[18] | string | P001:account:RemoteNonce:version |
| $.readiness.finding\_fingerprints[19] | string | P001:account:ReserveDestination:version |
| $.readiness.finding\_fingerprints[20] | string | P001:account:SettlementIntent:version |
| $.readiness.finding\_fingerprints[21] | string | P001:account:SettlementPolicy:version |
| $.readiness.finding\_fingerprints[22] | string | P001:account:UsageWindow:version |
| $.readiness.finding\_fingerprints[23] | string | P004:event:AssetConfigUpdated:discriminator |
| $.readiness.finding\_fingerprints[24] | string | P004:event:AssetExtensionRefreshed:discriminator |
| $.readiness.finding\_fingerprints[25] | string | P004:event:AssetModeChanged:discriminator |
| $.readiness.finding\_fingerprints[26] | string | P004:event:AssetRegistered:discriminator |
| $.readiness.finding\_fingerprints[27] | string | P004:event:AuthorityTransferAccepted:discriminator |
| $.readiness.finding\_fingerprints[28] | string | P004:event:AuthorityTransferCancelled:discriminator |
| $.readiness.finding\_fingerprints[29] | string | P004:event:AuthorityTransferProposed:discriminator |
| $.readiness.finding\_fingerprints[30] | string | P004:event:BasicTokenFreeze:discriminator |
| $.readiness.finding\_fingerprints[31] | string | P004:event:BasicTokenThaw:discriminator |
| $.readiness.finding\_fingerprints[32] | string | P004:event:ChanceryInitialized:discriminator |
| $.readiness.finding\_fingerprints[33] | string | P004:event:ConfigChangeAccepted:discriminator |
| $.readiness.finding\_fingerprints[34] | string | P004:event:ConfigChangeCancelled:discriminator |
| $.readiness.finding\_fingerprints[35] | string | P004:event:ConfigChangeExpired:discriminator |
| $.readiness.finding\_fingerprints[36] | string | P004:event:ConfigChangeProposed:discriminator |
| $.readiness.finding\_fingerprints[37] | string | P004:event:CrossChainInboundConsumed:discriminator |
| $.readiness.finding\_fingerprints[38] | string | P004:event:CrossChainInboundExpired:discriminator |
| $.readiness.finding\_fingerprints[39] | string | P004:event:CrossChainOutboundEmitted:discriminator |
| $.readiness.finding\_fingerprints[40] | string | P004:event:CrossChainOutboundReclaimed:discriminator |
| $.readiness.finding\_fingerprints[41] | string | P004:event:CrossChainSignerSetRegistered:discriminator |
| $.readiness.finding\_fingerprints[42] | string | P004:event:CrossChainSignerSetRotated:discriminator |
| $.readiness.finding\_fingerprints[43] | string | P004:event:EvidencePolicyRegistered:discriminator |
| $.readiness.finding\_fingerprints[44] | string | P004:event:EvidencePolicyUpdated:discriminator |
| $.readiness.finding\_fingerprints[45] | string | P004:event:FeePolicyRegistered:discriminator |
| $.readiness.finding\_fingerprints[46] | string | P004:event:FeePolicyUpdated:discriminator |
| $.readiness.finding\_fingerprints[47] | string | P004:event:IssuedTokenControlChange:discriminator |
| $.readiness.finding\_fingerprints[48] | string | P004:event:IssuedTokenControlInitialized:discriminator |
| $.readiness.finding\_fingerprints[49] | string | P004:event:IssuedTokenDeploymentVerified:discriminator |
| $.readiness.finding\_fingerprints[50] | string | P004:event:IssuedTokenExtensionObservationRefreshed:discriminator |
| $.readiness.finding\_fingerprints[51] | string | P004:event:LegacyMigration:discriminator |
| $.readiness.finding\_fingerprints[52] | string | P004:event:LegacyMigrationEnabled:discriminator |
| $.readiness.finding\_fingerprints[53] | string | P004:event:LimitPolicyRegistered:discriminator |
| $.readiness.finding\_fingerprints[54] | string | P004:event:LimitPolicyUpdated:discriminator |
| $.readiness.finding\_fingerprints[55] | string | P004:event:ModuleActivationStateInitialized:discriminator |
| $.readiness.finding\_fingerprints[56] | string | P004:event:ModuleStatusChanged:discriminator |
| $.readiness.finding\_fingerprints[57] | string | P004:event:PathwayPolicyRegistered:discriminator |
| $.readiness.finding\_fingerprints[58] | string | P004:event:PathwayPolicyUpdated:discriminator |
| $.readiness.finding\_fingerprints[59] | string | P004:event:PathwayStatusChanged:discriminator |
| $.readiness.finding\_fingerprints[60] | string | P004:event:PauseStateChange:discriminator |
| $.readiness.finding\_fingerprints[61] | string | P004:event:PermissionRevoked:discriminator |
| $.readiness.finding\_fingerprints[62] | string | P004:event:PermissionUpserted:discriminator |
| $.readiness.finding\_fingerprints[63] | string | P004:event:RemoteDomainPauseRelaxed:discriminator |
| $.readiness.finding\_fingerprints[64] | string | P004:event:RemoteDomainPolicyRegistered:discriminator |
| $.readiness.finding\_fingerprints[65] | string | P004:event:RemoteDomainPolicyUpdated:discriminator |
| $.readiness.finding\_fingerprints[66] | string | P004:event:ReserveDestinationRegistered:discriminator |
| $.readiness.finding\_fingerprints[67] | string | P004:event:ReserveDestinationStatusChanged:discriminator |
| $.readiness.finding\_fingerprints[68] | string | P004:event:ReserveWithdrawal:discriminator |
| $.readiness.finding\_fingerprints[69] | string | P004:event:SettlementIntentCancelled:discriminator |
| $.readiness.finding\_fingerprints[70] | string | P004:event:SettlementIntentCreated:discriminator |
| $.readiness.finding\_fingerprints[71] | string | P004:event:SettlementIntentExpired:discriminator |
| $.readiness.finding\_fingerprints[72] | string | P004:event:SettlementMint:discriminator |
| $.readiness.finding\_fingerprints[73] | string | P004:event:SettlementPolicyRegistered:discriminator |
| $.readiness.finding\_fingerprints[74] | string | P004:event:SettlementRedeem:discriminator |
| $.readiness.finding\_fingerprints[75] | string | P004:event:UsageWindowInitialized:discriminator |
| $.readiness.finding\_fingerprints[76] | string | P004:event:UsageWindowRolled:discriminator |
| $.readiness.finding\_fingerprints[77] | string | P006:instruction:close\_expired\_config\_change:instruction-missing-signer+permissionless crank |
| $.readiness.finding\_fingerprints[78] | string | P006:instruction:close\_expired\_settlement\_intent:instruction-missing-signer+permissionless crank |
| $.readiness.finding\_fingerprints[79] | string | P006:instruction:expire\_inbound\_message:instruction-missing-signer+permissionless crank |
| $.proof\_surface.path | string | formal\_verification/proof-surface.json |
| $.proof\_surface.sha256 | string | c4ee58fd3216b34d75eb99a4995fb2246c1e018ef035cfe0ac3cc84bbff7b855 |
| $.proof\_surface.model\_revision | string | 2026-07-23-findings-final-remediation-preproduction |
| $.proof\_summary.counts.raw\_spec\_theorems | number | 489 |
| $.proof\_summary.counts.spec\_theorems | number | 491 |
| $.proof\_summary.counts.durable\_theorems | number | 74 |
| $.proof\_summary.counts.total\_theorems | number | 565 |
| $.proof\_summary.counts.obligations | number | 273 |
| $.proof\_summary.counts.checklist | number | 273 |
| $.proof\_summary.counts.qedspec\_handlers | number | 34 |
| $.proof\_summary.counts.qedspec\_invariants | number | 9 |
| $.proof\_summary.counts.qedspec\_properties | number | 14 |
| $.proof\_summary.counts.qedspec\_covers | number | 4 |
| $.proof\_summary.counts.qedspec\_state\_fields | number | 76 |
| $.proof\_summary.counts.idl\_instructions | number | 70 |
| $.proof\_summary.counts.idl\_accounts | number | 23 |
| $.proof\_summary.counts.idl\_events | number | 54 |
| $.proof\_summary.name\_set\_sha256.raw\_spec\_theorems | string | ab17ae40f8508d99da3f07ba3c6884f20d036712e5ae5ff35f9ace613336f10b |
| $.proof\_summary.name\_set\_sha256.spec\_theorems | string | 2415975d7d20ddaf9f112cc5fa4a5072df446674f0ea3c9eae62876d28692cf6 |
| $.proof\_summary.name\_set\_sha256.durable\_theorems | string | 7580b582ebd2e6f751e7a3a9a77df9c1be282dc3c92857db898f8a77ef960bea |
| $.proof\_summary.name\_set\_sha256.obligations | string | 2306d368d582c3a565d3c6a356fc5f3e983e5691dbf8be95bd0d916093342ad9 |
| $.proof\_summary.name\_set\_sha256.checklist | string | 2306d368d582c3a565d3c6a356fc5f3e983e5691dbf8be95bd0d916093342ad9 |
| $.proof\_summary.name\_set\_sha256.qedspec\_handlers | string | a4048cee2cd2e58d66171bdb884aabbaed48e70bc043c92e8eaa4adb643aa458 |
| $.proof\_summary.name\_set\_sha256.qedspec\_invariants | string | 589a42254b4ed08f7bbb4e41b4c5c0b6fe21540df2b4247ba5e0b95428a45828 |
| $.proof\_summary.name\_set\_sha256.qedspec\_properties | string | 50a0ba191e00f6fd420cc6c8c5a11fa701bf60bcd56242fdc8546e4ae1e68e97 |
| $.proof\_summary.name\_set\_sha256.qedspec\_covers | string | 2bb777a2b5316fdd4cd50c7e66c64a21f52f69866bb801be013eb110f40d6645 |
| $.proof\_summary.name\_set\_sha256.qedspec\_state\_fields | string | 0295e1e9f18c79b4d8ae32ffe42e1fbe50000f0d872ed4920b07b33a166264d6 |
| $.proof\_summary.name\_set\_sha256.idl\_instructions | string | 8d22a551f83d9e16d5dd5c7149af0b66abc054417f2ed553b96aeb6e9d9ef151 |
| $.proof\_summary.name\_set\_sha256.idl\_accounts | string | 06ae8aced588cefe6f043c9fad80f384e000b915106b90d96417585f6bfdcfe1 |
| $.proof\_summary.name\_set\_sha256.idl\_events | string | 57610538a0bdeaffd354dec9253696203b4fb8cba48281e62ed97eb1b9b77888 |
| $.proof\_summary.missing\_obligations | number | 0 |
| $.proof\_summary.orphan\_obligations | number | 0 |
| $.proof\_summary.live\_sorries | number | 0 |
| $.results.path | string | artifacts/formal-verification-results.md |
| $.results.sha256 | string | c034589e5d115d24db6546ac7ffafdce87dd2607cd7ece8bb1ca84f3cdbb0cb7 |
| $.results.status | string | machine-checked |
| $.executions[0].name | string | setup |
| $.executions[0].command | string | make -C formal\_verification setup |
| $.executions[0].started\_at | string | 2026-07-30T17:11:14.131Z |
| $.executions[0].finished\_at | string | 2026-07-30T17:11:14.189Z |
| $.executions[0].exit\_status | number | 0 |
| $.executions[1].name | string | model-parity |
| $.executions[1].command | string | make -C formal\_verification model-parity |
| $.executions[1].started\_at | string | 2026-07-30T17:11:14.189Z |
| $.executions[1].finished\_at | string | 2026-07-30T17:11:17.283Z |
| $.executions[1].exit\_status | number | 0 |
| $.executions[2].name | string | remediation-parity |
| $.executions[2].command | string | make -C formal\_verification remediation-parity |
| $.executions[2].started\_at | string | 2026-07-30T17:11:17.283Z |
| $.executions[2].finished\_at | string | 2026-07-30T17:11:17.523Z |
| $.executions[2].exit\_status | number | 0 |
| $.executions[3].name | string | regeneration |
| $.executions[3].command | string | make -C formal\_verification regen-check |
| $.executions[3].started\_at | string | 2026-07-30T17:11:17.523Z |
| $.executions[3].finished\_at | string | 2026-07-30T17:11:17.891Z |
| $.executions[3].exit\_status | number | 0 |
| $.executions[4].name | string | lean-validity |
| $.executions[4].command | string | make -C formal\_verification test |
| $.executions[4].started\_at | string | 2026-07-30T17:11:17.891Z |
| $.executions[4].finished\_at | string | 2026-07-30T17:11:46.700Z |
| $.executions[4].exit\_status | number | 0 |
| $.executions[5].name | string | readiness |
| $.executions[5].command | string | make -C formal\_verification readiness |
| $.executions[5].started\_at | string | 2026-07-30T17:11:46.700Z |
| $.executions[5].finished\_at | string | 2026-07-30T17:11:46.796Z |
| $.executions[5].exit\_status | number | 0 |


### Release test receipt - artifacts/release-test-receipt.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | release-test-receipt |
| Source path | artifacts/release-test-receipt.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/release-test-receipt.json |
| Media type | application/json |
| Report detail | full |
| Size | 10107 bytes |
| SHA-256 | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.evidence\_class | string | self-recorded-execution-log |
| $.generated\_at | string | 2026-07-30T17:12:11.439Z |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.program\_identity | string | mainnet |
| $.sbf\_target\_cluster | string | mainnet-beta |
| $.production\_release | boolean | true |
| $.command | string | node scripts/release/RunReleaseSuite.mjs mainnet |
| $.artifact.elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.artifact.manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.artifact.source\_hash | string | fc4a1974891c89c0ec0ee7bf4a41556c0ad807cfcf830fcf788bf11612d3dfa1 |
| $.suites.rust\_workspace | boolean | true |
| $.suites.typescript\_unit | boolean | true |
| $.suites.litesvm\_e2e | boolean | true |
| $.suites.cross\_chain\_local | boolean | true |
| $.suites.generated\_client | boolean | true |
| $.suites.alignment | boolean | true |
| $.suites.state\_safety | boolean | true |
| $.suites.fv\_validity | boolean | true |
| $.suites.fv\_model\_parity | boolean | true |
| $.suites.fv\_remediation\_parity | boolean | true |
| $.suites.fv\_regeneration | boolean | true |
| $.suites.fv\_readiness | boolean | true |
| $.formal\_verification.path | string | artifacts/formal-verification-evidence.json |
| $.formal\_verification.sha256 | string | 718cc7fdb042b59867b8e9cf6eefad12ff18dac4ec4d6a7f56704aa9efb61a83 |
| $.formal\_verification.qed\_readiness\_sha256 | string | 0162e2f9bdb6217b9de030c4e79f3e5442c461ba6d6d85b037a735cd0d1d6232 |
| $.formal\_verification.qedspec\_sha256 | string | f85c3d980267cf80675787d968f38d0cd1c48f2cddc5b26619534a98fe9851af |
| $.formal\_verification.proofs\_sha256 | string | e5f9e29949c1d671fa9697467ae60c2a3004ddc28c4c2933d5f1e6a44871550d |
| $.executions[0].name | string | archive-hygiene |
| $.executions[0].command | string | node scripts/validation/ValidateArchiveHygiene.mjs --working-tree |
| $.executions[0].suite | string | alignment |
| $.executions[0].started\_at | string | 2026-07-30T17:01:46.116Z |
| $.executions[0].finished\_at | string | 2026-07-30T17:01:51.786Z |
| $.executions[0].exit\_status | number | 0 |
| $.executions[1].name | string | no-environment-config |
| $.executions[1].command | string | node scripts/validation/ValidateNoEnvironmentConfiguration.mjs |
| $.executions[1].suite | string | alignment |
| $.executions[1].started\_at | string | 2026-07-30T17:01:51.786Z |
| $.executions[1].finished\_at | string | 2026-07-30T17:01:53.213Z |
| $.executions[1].exit\_status | number | 0 |
| $.executions[2].name | string | generated-clean |
| $.executions[2].command | string | node scripts/validation/ValidateGeneratedTreeClean.mjs |
| $.executions[2].suite | string | alignment |
| $.executions[2].started\_at | string | 2026-07-30T17:01:53.213Z |
| $.executions[2].finished\_at | string | 2026-07-30T17:01:54.310Z |
| $.executions[2].exit\_status | number | 0 |
| $.executions[3].name | string | production-source |
| $.executions[3].command | string | node scripts/provenance/ValidateProductionSourceTree.mjs --provenance .release/source-provenance.json |
| $.executions[3].suite | string | alignment |
| $.executions[3].started\_at | string | 2026-07-30T17:01:54.310Z |
| $.executions[3].finished\_at | string | 2026-07-30T17:01:56.224Z |
| $.executions[3].exit\_status | number | 0 |
| $.executions[4].name | string | alignment |
| $.executions[4].command | string | node scripts/validation/ValidateAlignment.mjs |
| $.executions[4].suite | string | alignment |
| $.executions[4].started\_at | string | 2026-07-30T17:01:56.224Z |
| $.executions[4].finished\_at | string | 2026-07-30T17:01:58.448Z |
| $.executions[4].exit\_status | number | 0 |
| $.executions[5].name | string | network-identity |
| $.executions[5].command | string | node scripts/validation/ValidateNetworkIdentity.mjs --network mainnet |
| $.executions[5].suite | string | alignment |
| $.executions[5].started\_at | string | 2026-07-30T17:01:58.448Z |
| $.executions[5].finished\_at | string | 2026-07-30T17:01:58.661Z |
| $.executions[5].exit\_status | number | 0 |
| $.executions[6].name | string | state-safety |
| $.executions[6].command | string | node scripts/validation/ValidateStateSafety.mjs |
| $.executions[6].suite | string | state\_safety |
| $.executions[6].started\_at | string | 2026-07-30T17:01:58.661Z |
| $.executions[6].finished\_at | string | 2026-07-30T17:01:59.734Z |
| $.executions[6].exit\_status | number | 0 |
| $.executions[7].name | string | assurance-surface |
| $.executions[7].command | string | node scripts/validation/ValidateAssuranceSurfaceCounts.mjs |
| $.executions[7].suite | string | alignment |
| $.executions[7].started\_at | string | 2026-07-30T17:01:59.734Z |
| $.executions[7].finished\_at | string | 2026-07-30T17:01:59.922Z |
| $.executions[7].exit\_status | number | 0 |
| $.executions[8].name | string | repository-provenance |
| $.executions[8].command | string | node scripts/provenance/ValidateRepositoryProvenance.mjs --source head --allow-incomplete |
| $.executions[8].suite | string | alignment |
| $.executions[8].started\_at | string | 2026-07-30T17:01:59.922Z |
| $.executions[8].finished\_at | string | 2026-07-30T17:02:07.364Z |
| $.executions[8].exit\_status | number | 0 |
| $.executions[9].name | string | issued-token-launch |
| $.executions[9].command | string | node scripts/validation/ValidateIssuedTokenLaunch.mjs |
| $.executions[9].suite | string | alignment |
| $.executions[9].started\_at | string | 2026-07-30T17:02:07.364Z |
| $.executions[9].finished\_at | string | 2026-07-30T17:02:07.419Z |
| $.executions[9].exit\_status | number | 0 |
| $.executions[10].name | string | cross-chain-launch |
| $.executions[10].command | string | node scripts/validation/ValidateCrossChainLaunchDisabled.mjs |
| $.executions[10].suite | string | alignment |
| $.executions[10].started\_at | string | 2026-07-30T17:02:07.419Z |
| $.executions[10].finished\_at | string | 2026-07-30T17:02:07.455Z |
| $.executions[10].exit\_status | number | 0 |
| $.executions[11].name | string | rust-workspace |
| $.executions[11].command | string | cargo test --workspace --locked |
| $.executions[11].suite | string | rust\_workspace |
| $.executions[11].started\_at | string | 2026-07-30T17:02:07.455Z |
| $.executions[11].finished\_at | string | 2026-07-30T17:02:14.025Z |
| $.executions[11].exit\_status | number | 0 |
| $.executions[12].name | string | build-sbf |
| $.executions[12].command | string | node scripts/release/BuildSbfArtifact.mjs --config config/builds/mainnet.json |
| $.executions[12].suite | string | litesvm\_e2e |
| $.executions[12].started\_at | string | 2026-07-30T17:02:14.025Z |
| $.executions[12].finished\_at | string | 2026-07-30T17:02:40.549Z |
| $.executions[12].exit\_status | number | 0 |
| $.executions[13].name | string | release-typecheck |
| $.executions[13].command | string | yarn typecheck:release |
| $.executions[13].suite | string | typescript\_unit |
| $.executions[13].started\_at | string | 2026-07-30T17:02:40.549Z |
| $.executions[13].finished\_at | string | 2026-07-30T17:02:45.598Z |
| $.executions[13].exit\_status | number | 0 |
| $.executions[14].name | string | typescript-unit |
| $.executions[14].command | string | yarn test:unit:ts |
| $.executions[14].suite | string | typescript\_unit |
| $.executions[14].started\_at | string | 2026-07-30T17:02:45.598Z |
| $.executions[14].finished\_at | string | 2026-07-30T17:03:14.144Z |
| $.executions[14].exit\_status | number | 0 |
| $.executions[15].name | string | litesvm-e2e |
| $.executions[15].command | string | node scripts/release/RunLiteSvmE2E.mjs --config config/tests/litesvm-mainnet.json |
| $.executions[15].suite | string | litesvm\_e2e |
| $.executions[15].started\_at | string | 2026-07-30T17:03:14.144Z |
| $.executions[15].finished\_at | string | 2026-07-30T17:11:07.059Z |
| $.executions[15].exit\_status | number | 0 |
| $.executions[16].name | string | cross-chain-local |
| $.executions[16].command | string | yarn test:cross-chain:local |
| $.executions[16].suite | string | cross\_chain\_local |
| $.executions[16].started\_at | string | 2026-07-30T17:11:07.059Z |
| $.executions[16].finished\_at | string | 2026-07-30T17:11:08.632Z |
| $.executions[16].exit\_status | number | 0 |
| $.executions[17].name | string | generated-client |
| $.executions[17].command | string | yarn test:client-generated |
| $.executions[17].suite | string | generated\_client |
| $.executions[17].started\_at | string | 2026-07-30T17:11:08.632Z |
| $.executions[17].finished\_at | string | 2026-07-30T17:11:13.704Z |
| $.executions[17].exit\_status | number | 0 |
| $.executions[18].name | string | formal-verification-setup |
| $.executions[18].command | string | make -C formal\_verification setup |
| $.executions[18].suite | string | fv\_regeneration |
| $.executions[18].started\_at | string | 2026-07-30T17:11:14.131Z |
| $.executions[18].finished\_at | string | 2026-07-30T17:11:14.189Z |
| $.executions[18].exit\_status | number | 0 |
| $.executions[19].name | string | formal-verification-model-parity |
| $.executions[19].command | string | make -C formal\_verification model-parity |
| $.executions[19].suite | string | fv\_model\_parity |
| $.executions[19].started\_at | string | 2026-07-30T17:11:14.189Z |
| $.executions[19].finished\_at | string | 2026-07-30T17:11:17.283Z |
| $.executions[19].exit\_status | number | 0 |
| $.executions[20].name | string | formal-verification-remediation-parity |
| $.executions[20].command | string | make -C formal\_verification remediation-parity |
| $.executions[20].suite | string | fv\_remediation\_parity |
| $.executions[20].started\_at | string | 2026-07-30T17:11:17.283Z |
| $.executions[20].finished\_at | string | 2026-07-30T17:11:17.523Z |
| $.executions[20].exit\_status | number | 0 |
| $.executions[21].name | string | formal-verification-regeneration |
| $.executions[21].command | string | make -C formal\_verification regen-check |
| $.executions[21].suite | string | fv\_regeneration |
| $.executions[21].started\_at | string | 2026-07-30T17:11:17.523Z |
| $.executions[21].finished\_at | string | 2026-07-30T17:11:17.891Z |
| $.executions[21].exit\_status | number | 0 |
| $.executions[22].name | string | formal-verification-lean-validity |
| $.executions[22].command | string | make -C formal\_verification test |
| $.executions[22].suite | string | fv\_validity |
| $.executions[22].started\_at | string | 2026-07-30T17:11:17.891Z |
| $.executions[22].finished\_at | string | 2026-07-30T17:11:46.700Z |
| $.executions[22].exit\_status | number | 0 |
| $.executions[23].name | string | formal-verification-readiness |
| $.executions[23].command | string | make -C formal\_verification readiness |
| $.executions[23].suite | string | fv\_readiness |
| $.executions[23].started\_at | string | 2026-07-30T17:11:46.700Z |
| $.executions[23].finished\_at | string | 2026-07-30T17:11:46.796Z |
| $.executions[23].exit\_status | number | 0 |
| $.executions[24].name | string | post-formal-deployment-hardening |
| $.executions[24].command | string | yarn test:post-formal:deployment-hardening |
| $.executions[24].suite | string | alignment |
| $.executions[24].started\_at | string | 2026-07-30T17:11:53.042Z |
| $.executions[24].finished\_at | string | 2026-07-30T17:11:54.063Z |
| $.executions[24].exit\_status | number | 0 |
| $.executions[25].name | string | readiness |
| $.executions[25].command | string | node scripts/validation/ValidateReleaseReadiness.mjs --network mainnet |
| $.executions[25].suite | string | alignment |
| $.executions[25].started\_at | string | 2026-07-30T17:11:54.063Z |
| $.executions[25].finished\_at | string | 2026-07-30T17:12:06.738Z |
| $.executions[25].exit\_status | number | 0 |
| $.ci.provider | string | local |
| $.ci.run\_id | string | v1.0.0 |
| $.ci.run\_attempt | string | 1 |
| $.ci.workflow\_ref | string | local-release/mainnet |


### Release evidence - artifacts/release-evidence.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | release-evidence |
| Source path | artifacts/release-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/release-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 3937 bytes |
| SHA-256 | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.generated\_at | string | 2026-07-30T17:12:22.620Z |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.source\_release | string | v1.0.0 |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.program\_identity | string | mainnet |
| $.sbf\_target\_cluster | string | mainnet-beta |
| $.production\_release | boolean | true |
| $.artifact.elf\_path | string | target/deploy/chancery.so |
| $.artifact.elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.artifact.manifest\_path | string | artifacts/sbf-artifact.json |
| $.artifact.manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.artifact.source\_hash | string | fc4a1974891c89c0ec0ee7bf4a41556c0ad807cfcf830fcf788bf11612d3dfa1 |
| $.formal\_verification.path | string | artifacts/formal-verification-evidence.json |
| $.formal\_verification.sha256 | string | 718cc7fdb042b59867b8e9cf6eefad12ff18dac4ec4d6a7f56704aa9efb61a83 |
| $.formal\_verification.qed\_readiness\_sha256 | string | 0162e2f9bdb6217b9de030c4e79f3e5442c461ba6d6d85b037a735cd0d1d6232 |
| $.formal\_verification.qedspec\_sha256 | string | f85c3d980267cf80675787d968f38d0cd1c48f2cddc5b26619534a98fe9851af |
| $.formal\_verification.proofs\_sha256 | string | e5f9e29949c1d671fa9697467ae60c2a3004ddc28c4c2933d5f1e6a44871550d |
| $.test\_receipt.path | string | artifacts/release-test-receipt.json |
| $.test\_receipt.sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.test\_receipt.generated\_at | string | 2026-07-30T17:12:11.439Z |
| $.test\_receipt.command | string | node scripts/release/RunReleaseSuite.mjs mainnet |
| $.inputs.releaseAttestationPolicy | string | 88bc9101250152749face943f730ac15d8838070134287e1579a5a756b1171e0 |
| $.inputs.audit | string | 45adbc5e5b927970b5679c458e377f0d113e4e9294f8b699fbd290b315e24108 |
| $.inputs.auditManifest | string | 4b2b9ff300856ee311b365d7f33ca1c7f2125ed012f360218f3194ff044acd76 |
| $.inputs.auditProvenance | string | ff5d8188bbeabcbc8357e0ec8dfde79715499b528f9c0c9c4095bf8dce718999 |
| $.inputs.auditRemediationLedger | string | eb9a4977e2cf2f12f45e658a13281cc0f7b22b92c1ed2acb3ee1448eefedc21c |
| $.inputs.generatedArtifacts | string | 4a581d887dbe2e64357fc0946c77c9e6ddf21ca15dbd775ccad55a5956f9d6d3 |
| $.inputs.issuedTokenLaunch | string | 6d89da8748f17ef2cd9b32f5d3448d61337a7473e0b4c3f7bcbdf247a14cc960 |
| $.inputs.license | string | 8b58a36c258a4c3ce7f02a2984340514d06c6401bfd9e9f0f8d346cfde2ac617 |
| $.inputs.selectedBuildProfile | string | c4feef50e97d470f601e54c28f2135700d12f87b7a77167c2f797a2283841b65 |
| $.inputs.selectedNetworkIdentity | string | fca896c9c1508183eb9f0ddb3f7704236dff3b0eec789d1c75a331393e0b924f |
| $.inputs.selectedRuntimeTemplate | string | ffaf410ddb8f0124c7e1e83d2bb9340a8ecd6793965d11a8c7fc3b18ba2552ea |
| $.inputs.ceremonyPlanTemplate | string | 8136ca62648dec977578d3c2f3db87deb33f28c3463e6c85055b7982c899a2a6 |
| $.inputs.ceremonyActivationPlanTemplate | string | 2e0ab4f0f042f51f45767a7c9ca1b07e649fc8c7bd3330474fe327f93463fc7f |
| $.inputs.releaseReadiness | string | 53d5386fa436b03ca7e1801b797e4b70333778b862edd6279a963d3d8b63642d |
| $.inputs.securityMetadata | string | f62e6b1c1c833ff501653cfacf440bddbe05baaeafcdc623252bd7b3f8a5d457 |
| $.inputs.canonicalIdl | string | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |
| $.inputs.formalVerificationResults | string | c034589e5d115d24db6546ac7ffafdce87dd2607cd7ece8bb1ca84f3cdbb0cb7 |
| $.inputs.formalVerificationReadme | string | d4a75341d4c286f0cff58978a3183536759934efd668bcf5c20da16e25457103 |
| $.test\_suites.rust\_workspace | boolean | true |
| $.test\_suites.typescript\_unit | boolean | true |
| $.test\_suites.litesvm\_e2e | boolean | true |
| $.test\_suites.cross\_chain\_local | boolean | true |
| $.test\_suites.generated\_client | boolean | true |
| $.test\_suites.alignment | boolean | true |
| $.test\_suites.state\_safety | boolean | true |
| $.test\_suites.fv\_validity | boolean | true |
| $.test\_suites.fv\_model\_parity | boolean | true |
| $.test\_suites.fv\_remediation\_parity | boolean | true |
| $.test\_suites.fv\_regeneration | boolean | true |
| $.test\_suites.fv\_readiness | boolean | true |
| $.ci.provider | string | local |
| $.ci.run\_id | string | v1.0.0 |
| $.ci.run\_attempt | string | 1 |
| $.ci.workflow\_ref | string | local-release/mainnet |


### Mainnet preflight evidence - .mainnet/preflight-evidence.json

| Field | Value |
|---|---|
| Stage | preflight |
| Artifact type | mainnet-preflight-evidence |
| Source path | .mainnet/preflight-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/preflight-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 8666 bytes |
| SHA-256 | 77d73dd5be79b0ae8683f0e0c2243b3fb2ee8b412f06c3369ad9671f3c040ae6 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.collateral\_inventory\_verified | boolean | true |
| $.network\_writes\_performed | boolean | false |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.verified\_at | string | 2026-07-30T17:20:02.639Z |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.rpc\_providers.primary.provider\_id | string | helius |
| $.rpc\_providers.primary.endpoint | string | https://mainnet.helius-rpc.com/&lt;redacted&gt; |
| $.rpc\_providers.primary.genesis\_hash | string | 5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d |
| $.rpc\_providers.primary.finalized\_slot | string | 436192875 |
| $.rpc\_providers.primary.finalized\_block\_time | number | 1785431831 |
| $.rpc\_providers.primary.finalized\_block\_age\_seconds | number | 14 |
| $.rpc\_providers.secondary.provider\_id | string | ALCHEMY |
| $.rpc\_providers.secondary.endpoint | string | https://solana-mainnet.g.alchemy.com/&lt;redacted&gt; |
| $.rpc\_providers.secondary.genesis\_hash | string | 5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d |
| $.rpc\_providers.secondary.finalized\_slot | string | 436192875 |
| $.rpc\_providers.secondary.finalized\_block\_time | number | 1785431831 |
| $.rpc\_providers.secondary.finalized\_block\_age\_seconds | number | 15 |
| $.rpc\_providers.finalized\_slot\_divergence | string | 0 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.program\_exists | boolean | true |
| $.redeploy\_requested | boolean | true |
| $.plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_intent\_sha256 | string | 151a2a349d4501cd81b5cfb767e9c7181cd4b3f0dfa59eaeec73439a229375da |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.release\_test\_receipt\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.release\_artifact\_attestation\_sha256 | string | 7dde0a0212f226cf172e199fdf45f52008b7469cdde488cea5164e2ebb404b2d |
| $.sbf\_manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.deployment\_batch\_plan\_sha256 | string | 5eeeae7166683df7716cd84ae12f1826bba8689c2ba25747028cf8dc5fe5134e |
| $.deployment\_batch\_preparation\_sha256 | string | d8bfcd5df9ef92779199f19b019b770b1a427651abf1cf7e8cbed46ece531121 |
| $.expected\_elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.authorities.fee\_payer | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.authorities.setup | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.authorities.initial\_upgrade | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.authorities.final\_upgrade | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.balances\_lamports.fee\_payer | string | 32625248621 |
| $.balances\_lamports.setup\_authority | string | 32625248621 |
| $.balances\_lamports.initial\_upgrade\_authority | string | 32625248621 |
| $.required\_balances\_lamports.fee\_payer | string | 8315594320 |
| $.required\_balances\_lamports.setup\_authority | string | 5000000000 |
| $.required\_balances\_lamports.initial\_upgrade\_authority | string | 5000000000 |
| $.deployment\_cost\_budget.path | string | .mainnet/deployment-costs/deployment-cost-budget.json |
| $.deployment\_cost\_budget.sha256 | string | 58247690fa26a4ecbca886882ee02eb52c7e767abfe740b46832643cd477110f |
| $.deployment\_cost\_budget.rent\_model\_source | string | rpc |
| $.deployment\_cost\_budget.lookup\_table\_address\_count | number | 65 |
| $.deployment\_cost\_budget.permanent\_account\_count | number | 35 |
| $.deployment\_cost\_budget.temporary\_refundable\_account\_peak\_count | number | 3 |
| $.deployment\_cost\_budget.permanent\_locked\_lamports | string | 7500778080 |
| $.deployment\_cost\_budget.peak\_refundable\_lamports | string | 8853120 |
| $.deployment\_cost\_budget.operational\_fee\_reserve\_lamports | string | 50000000 |
| $.deployment\_cost\_budget.safety\_margin\_lamports | string | 755963120 |
| $.deployment\_cost\_budget.recommended\_fee\_payer\_balance\_lamports | string | 8315594320 |
| $.deployment\_cost\_budget.enforced\_for\_fresh\_deployment | boolean | false |
| $.canary\_funding\_readiness.active\_asset\_symbol | string | USDC |
| $.canary\_funding\_readiness.active\_asset\_mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.canary\_funding\_readiness.active\_asset\_token\_program | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.canary\_funding\_readiness.required\_asset\_amount | string | 1000000 |
| $.canary\_funding\_readiness.lookup\_table\_address\_count | number | 65 |
| $.canary\_funding\_readiness.source.owner | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.canary\_funding\_readiness.source.token\_account | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.canary\_funding\_readiness.source.balance\_base\_units | string | 5000000 |
| $.canary\_funding\_readiness.source.primary\_verified\_slot | string | 436192878 |
| $.canary\_funding\_readiness.source.secondary\_verified\_slot | string | 436192877 |
| $.canary\_funding\_readiness.source.account\_data\_sha256 | string | 84a949be233f3f44a9d031c75de10520cde79d5af010f83c4182ae5ad03e22c6 |
| $.canary\_funding\_readiness.reserve.owner | string | 8anxfyoftY9hPwxdvReet2beFS2HXjcXraPEamo4nGyB |
| $.canary\_funding\_readiness.reserve.token\_account | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.canary\_funding\_readiness.reserve.balance\_base\_units | string | 0 |
| $.canary\_funding\_readiness.reserve.primary\_verified\_slot | string | 436192879 |
| $.canary\_funding\_readiness.reserve.secondary\_verified\_slot | string | 436192878 |
| $.canary\_funding\_readiness.reserve.account\_data\_sha256 | string | 79dc0a38c81d451d6ea65671188bc17f99ed42f3cbb45a80f015db5f0deb0d98 |
| $.canary\_funding\_readiness.issued\_destination.owner | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.canary\_funding\_readiness.issued\_destination.token\_account | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.canary\_funding\_readiness.issued\_destination.balance\_base\_units | string | 0 |
| $.canary\_funding\_readiness.issued\_destination.primary\_verified\_slot | string | 436192880 |
| $.canary\_funding\_readiness.issued\_destination.secondary\_verified\_slot | string | 436192879 |
| $.canary\_funding\_readiness.issued\_destination.account\_data\_sha256 | string | 660d7b0877916dce42eb3000d53b80ce16bd191fb569cb861b41a809c7a18a7a |
| $.canary\_funding\_readiness.reserve\_destinations[0].asset\_symbol | string | USDC |
| $.canary\_funding\_readiness.reserve\_destinations[0].vault\_role | string | treasury |
| $.canary\_funding\_readiness.reserve\_destinations[0].squads\_multisig\_address | string | AqSWejgnsyE7N32TKiaVgtqiBMxRQP5vm5bCDkejaePQ |
| $.canary\_funding\_readiness.reserve\_destinations[0].squads\_vault\_address | string | 9TY8Wy4SMfrisMUfPK27sA4JysCdAYuNb7KAT45dCvMv |
| $.canary\_funding\_readiness.reserve\_destinations[0].destination\_owner | string | 9TY8Wy4SMfrisMUfPK27sA4JysCdAYuNb7KAT45dCvMv |
| $.canary\_funding\_readiness.reserve\_destinations[0].destination\_token\_account | string | EArZ81SN2ph8FKL4X8KUS95DGHUCZsupMWZtFX1NySeq |
| $.canary\_funding\_readiness.reserve\_destinations[0].canonical\_associated\_token\_account | string | EArZ81SN2ph8FKL4X8KUS95DGHUCZsupMWZtFX1NySeq |
| $.canary\_funding\_readiness.reserve\_destinations[0].token\_program\_kind | string | spl-token |
| $.live\_program.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.live\_program.upgrade\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.live\_program.elf\_sha256 | string | 3d771f4c0bd119bbbba0cc754f24124664fd4ce0a5839b944a514acdc6d2d128 |
| $.squads\_v4\_custody.custody | string | FOUR\_DISTINCT\_MULTISIGS |
| $.squads\_v4\_custody.program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.multisig\_address | string | 4hFbN3HSmz4vBVNsv3MP8DfaKJKjAunrfzaXmQ4x1pQP |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.policy\_sha256 | string | 5f9fbaafe5f0c83b75fa59ce920cda135aeebcfdbe5768031a5e0487dea123ed |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.threshold | number | 1 |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.time\_lock\_seconds | number | 0 |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.vault.vault\_index | number | 0 |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.vault.vault\_address | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.vault.observed\_slot | string | 436193048 |
| $.squads\_v4\_custody.policies.program\_upgrade\_authority.vault.multisig\_account\_sha256 | string | 70709ebddac345822a65d5fb7159c457b8aed52f35b02fb285f7f045fa8b61a3 |
| $.squads\_v4\_custody.policies.governance.multisig\_address | string | 69EGL7EnwL5gGCGsf1m4Rp5tzi6dm5TmfCL32WgjRWzD |
| $.squads\_v4\_custody.policies.governance.policy\_sha256 | string | c5d0169925dfeaa22fcaca6861b585d0c0f85a2c6ed75da4dc8ce1b3f18f214a |
| $.squads\_v4\_custody.policies.governance.threshold | number | 1 |
| $.squads\_v4\_custody.policies.governance.time\_lock\_seconds | number | 0 |
| $.squads\_v4\_custody.policies.governance.vault.vault\_index | number | 0 |
| $.squads\_v4\_custody.policies.governance.vault.vault\_address | string | 5XW6L6Qde5ppeB82rZ9aUW1DqyXh3bknmz5WEc15jWq9 |
| $.squads\_v4\_custody.policies.governance.vault.observed\_slot | string | 436193062 |
| $.squads\_v4\_custody.policies.governance.vault.multisig\_account\_sha256 | string | 22e569a13a120ee2ffb8f3bcc0e14d0b6e1cd9d1bd23be5d39a462dd14da3a5d |
| $.squads\_v4\_custody.policies.operations.multisig\_address | string | 5xhpNfxUtFYDn4A4d1FhcCWP8E52JQJf9iwCmip78axG |
| $.squads\_v4\_custody.policies.operations.policy\_sha256 | string | ef60891bbc7b8f489e786e8d0f8a8584491b596f844b44b7002108583824565d |
| $.squads\_v4\_custody.policies.operations.threshold | number | 1 |
| $.squads\_v4\_custody.policies.operations.time\_lock\_seconds | number | 0 |
| $.squads\_v4\_custody.policies.operations.vault.vault\_index | number | 0 |
| $.squads\_v4\_custody.policies.operations.vault.vault\_address | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.squads\_v4\_custody.policies.operations.vault.observed\_slot | string | 436193076 |
| $.squads\_v4\_custody.policies.operations.vault.multisig\_account\_sha256 | string | 720ff1f5280b6ea53d0fa8e7ea21472c41485dd688f9c2dc76df47c8876e9795 |
| $.squads\_v4\_custody.policies.emergency.multisig\_address | string | uRd4UGLznc2YW2N6bVvVxwaRCCKwEfuG2VuokRfajNQ |
| $.squads\_v4\_custody.policies.emergency.policy\_sha256 | string | d6e1a820d444c7f02bdabd0707a1459f2e6cf8fd426f2e535cdab0272fbdc697 |
| $.squads\_v4\_custody.policies.emergency.threshold | number | 1 |
| $.squads\_v4\_custody.policies.emergency.time\_lock\_seconds | number | 0 |
| $.squads\_v4\_custody.policies.emergency.vault.vault\_index | number | 0 |
| $.squads\_v4\_custody.policies.emergency.vault.vault\_address | string | 32W3GbcTPb8J1mhrqrZrUETQkKv5FeigZpAmcoitNxkk |
| $.squads\_v4\_custody.policies.emergency.vault.observed\_slot | string | 436193090 |
| $.squads\_v4\_custody.policies.emergency.vault.multisig\_account\_sha256 | string | 1c07a6bf2c16d045dd44c22af14ff165e6b89578f53773366872a43ed5579769 |
| $.issued\_mint\_zero\_supply\_required | boolean | false |
| $.collateral\_inventory\_verified | boolean | true |
| $.network\_writes\_performed | boolean | false |


### Inert program metadata evidence - .mainnet/pmp-inert-deployment-evidence.json

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | inert-program-metadata-evidence |
| Source path | .mainnet/pmp-inert-deployment-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/pmp-inert-deployment-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1322 bytes |
| SHA-256 | 7a5d8ed930f86cfa5348def43f303ccde4fbef8bad1d06f0d9e6fcdf4874dc66 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-07-30T17:23:41.750Z |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.verification | string | live-refetch |
| $.records | array | Array (2 items) |


### Inert binary deployment evidence - .mainnet/inert-binary-deployment-evidence.json

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | inert-binary-deployment-evidence |
| Source path | .mainnet/inert-binary-deployment-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/inert-binary-deployment-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1717 bytes |
| SHA-256 | 68a0ca969f2228582437f281b9d1073a9be989ab7a47f0b6538c1c0bb7bc78c0 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.completed\_at | string | 2026-07-30T17:23:51.338Z |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.upgrade\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.live\_elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.bootstrap\_plan\_file\_sha256 | string | cbed1f6326439d520c90e12324febd654be587d200a0ce77a78d170057f80261 |
| $.deployment\_approval\_sha256 | string | 4f23fd8265cb116c6fec19c9ef1e23ee206599d8aeada4201898ac5018d57724 |
| $.deployment\_approval\_file\_sha256 | string | b9e81a8d0bc93e2f5af9b4c83cbc7779cabc988c1f068eaab2685cd3770e83a3 |
| $.pmp\_evidence\_sha256 | string | 7a5d8ed930f86cfa5348def43f303ccde4fbef8bad1d06f0d9e6fcdf4874dc66 |
| $.ceremony\_lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.ceremony\_lookup\_table\_address | string | 5axj81KGJp18dsEq4kH22B7MvkossN8GfHXUVKaeSFUq |
| $.ceremony\_lookup\_table\_addresses\_sha256 | string | 7d392dca08ea64ef9b926d1b0fffda07b1a078c2389dd958fdb2f8ae727161e3 |
| $.ceremony\_lookup\_table\_journal\_sha256 | string | f96cdd6b5cda3e79db35cebd5e3627869bb74f50167080c06a076ee68b11ab28 |
| $.program\_state\_initialized | boolean | false |
| $.settlement\_activation | string | NOT\_PERFORMED |
| $.authority\_handoff | string | NOT\_PERFORMED |
| $.program\_upgrade\_authority\_handoff | string | NOT\_PERFORMED |


### Activation preparation evidence - .mainnet/activation-preparation-evidence.json

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | activation-preparation-evidence |
| Source path | .mainnet/activation-preparation-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 4168 bytes |
| SHA-256 | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | POLICIES\_AND\_ACTIVATION\_CHANGES\_APPLIED |

#### Actions and changes

| Action | Kind | Status | Target | Change ID |
|---|---|---|---|---|
| register USDC reserve destination | 6 | CONSUMED | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP | 5 | CONSUMED | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| activate USDC canary AssetConfig | 17 | CONSUMED | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.updated\_at | string | 2026-07-30T17:59:14.357Z |
| $.updated\_at\_slot | string | 436198835 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.activation\_preflight\_evidence\_sha256 | string | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| $.activation\_approval\_sha256 | string | aef490a778f824fb39d89a5b672d40705deb002aa2b98a503fbd242363e9c62e |
| $.activation\_approval\_file\_sha256 | string | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |
| $.direct\_policy\_accounts.fee | object | {} |
| $.direct\_policy\_accounts.limit["2222222222222222222222222222222222222222222222222222222222222222"] | string | HB1SZ2BJRscwF7UeyhtB8jfACb2gxNsf4J49gq6TjYy6 |
| $.direct\_policy\_accounts.limit["3333333333333333333333333333333333333333333333333333333333333333"] | string | DePRTku1292XFaviwwhikZmuPamBioUAPamwDCimUj7b |
| $.direct\_policy\_accounts.limit["4444444444444444444444444444444444444444444444444444444444444444"] | string | FYvZvktoDu5iyQLknf1qMSZmFHhiCpBBJ1k8AEzCEvgn |
| $.direct\_policy\_accounts.limit["5555555555555555555555555555555555555555555555555555555555555555"] | string | EHNHJaKFrpN5nDSGeYkDsRcDVnAJ76SBZjsKdxjyxNg9 |
| $.direct\_policy\_accounts.limit["6666666666666666666666666666666666666666666666666666666666666666"] | string | 4vCLw2brPtvQeN1huYcxmhkW1wdqnT1TYfQtoiS2XJPH |
| $.direct\_policy\_accounts.settlement | object | {} |
| $.direct\_policy\_accounts.pathway["8888888888888888888888888888888888888888888888888888888888888888"] | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.pending\_changes[0].description | string | register USDC reserve destination |
| $.pending\_changes[0].address | string | 52TpQFnzy6kBUyZTwbdLwGLhD7Mo7mpnN6XYXtT2WJW1 |
| $.pending\_changes[0].change\_id | string | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| $.pending\_changes[0].change\_kind | number | 6 |
| $.pending\_changes[0].risk\_class | number | 4 |
| $.pending\_changes[0].target\_account | string | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| $.pending\_changes[0].old\_value\_hash | string | 67fac504065cf258847ad103bd62def0f8ae9b51d953a943ea5db362f3a6aba8 |
| $.pending\_changes[0].new\_value\_hash | string | 31867a818daddd52d32873cf5bdd513c464085e2faae5377da56f05032952abd |
| $.pending\_changes[0].proposer\_nonce | string | 1001 |
| $.pending\_changes[0].executable\_after\_unix\_timestamp | string | 0 |
| $.pending\_changes[0].expires\_at\_unix\_timestamp | string | 0 |
| $.pending\_changes[0].status | string | CONSUMED |
| $.pending\_changes[1].description | string | grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.pending\_changes[1].address | string | Eb1AyYPAFeBWcZBKy4wTDtTZ83YbbZgvcWgvuMRG4f8f |
| $.pending\_changes[1].change\_id | string | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| $.pending\_changes[1].change\_kind | number | 5 |
| $.pending\_changes[1].risk\_class | number | 2 |
| $.pending\_changes[1].target\_account | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.pending\_changes[1].old\_value\_hash | string | e9c98d4eaae6bca4019c8f004c7177e6f89bf934f0fcb8c9407bc09f8cf8be78 |
| $.pending\_changes[1].new\_value\_hash | string | de5cc7e28648cd87abe63ba88ab5146fd59d05d0277f2a397b279c69797f2d57 |
| $.pending\_changes[1].proposer\_nonce | string | 1002 |
| $.pending\_changes[1].executable\_after\_unix\_timestamp | string | 0 |
| $.pending\_changes[1].expires\_at\_unix\_timestamp | string | 0 |
| $.pending\_changes[1].status | string | CONSUMED |
| $.pending\_changes[2].description | string | activate USDC canary AssetConfig |
| $.pending\_changes[2].address | string | 5XdHssreHRC8wfuh4e9WTgcbSEWLtFDpPiPW64uLma3a |
| $.pending\_changes[2].change\_id | string | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |
| $.pending\_changes[2].change\_kind | number | 17 |
| $.pending\_changes[2].risk\_class | number | 2 |
| $.pending\_changes[2].target\_account | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.pending\_changes[2].old\_value\_hash | string | 542a10e7ad02f53b48ef8a9d33914f89f9ba373b67c34ce0b2a469f3454910c1 |
| $.pending\_changes[2].new\_value\_hash | string | dc6e1bc98b4fab98e8048cef176cebf69b62e866568520b78b37826774bb5b6b |
| $.pending\_changes[2].proposer\_nonce | string | 1101 |
| $.pending\_changes[2].executable\_after\_unix\_timestamp | string | 0 |
| $.pending\_changes[2].expires\_at\_unix\_timestamp | string | 0 |
| $.pending\_changes[2].status | string | CONSUMED |
| $.reserve\_outflow | string | DISABLED\_CANARY |
| $.stage | string | POLICIES\_AND\_ACTIVATION\_CHANGES\_APPLIED |
| $.all\_pending\_changes\_consumed | boolean | true |


### Canary transaction journal - .mainnet/canary-transaction-journal.json

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | canary-transaction-journal |
| Source path | .mainnet/canary-transaction-journal.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-transaction-journal.json |
| Media type | application/json |
| Report detail | summary |
| Size | 22942 bytes |
| SHA-256 | 52a03ada2bfab05068496979b487c34bcd639bef685c12f17eecc9abfc43c276 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | COMPLETE |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 4 |
| $.revision | number | 9 |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.runtime\_config\_sha256 | string | 4854e3c010eb47683e33af655327f9e6ab436dc67893ff2596ef12be1c424127 |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.canary\_approval\_sha256 | string | 13d5151fb9b5b70b43ccc9f5cee5791e3a2f8047719a17dd53406ecb5a554046 |
| $.canary\_approval\_file\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.lookup\_table\_address | string | 5axj81KGJp18dsEq4kH22B7MvkossN8GfHXUVKaeSFUq |
| $.lookup\_table\_addresses\_sha256 | string | 7d392dca08ea64ef9b926d1b0fffda07b1a078c2389dd958fdb2f8ae727161e3 |
| $.principal | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.pathway\_id | string | 8888888888888888888888888888888888888888888888888888888888888888 |
| $.canary\_asset\_symbol | string | USDC |
| $.created\_at | string | 2026-07-30T18:06:49.576Z |
| $.updated\_at | string | 2026-07-30T18:07:31.003Z |
| $.stage | string | COMPLETE |
| $.ambiguous\_reason | null | null |
| $.baseline | object | Object (6 fields) |
| $.post\_mint\_state | object | Object (6 fields) |
| $.final\_state | object | Object (6 fields) |
| $.mint | object | Object (1 fields) |
| $.redeem | object | Object (1 fields) |


### Canary execution evidence - .mainnet/canary-execution-evidence.json

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | canary-execution-evidence |
| Source path | .mainnet/canary-execution-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-execution-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 16368 bytes |
| SHA-256 | 45e6d52185bbf62b70e7e9864304a48baa4b905283e4a8b1e21229603a822c49 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.performed | boolean | true |
| $.reconciliation | string | CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED |

#### Transactions

| Action | Signature | Slot | Block time | Status | Program ID |
|---|---|---|---|---|---|
| Canary mint | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe | 436200007 | 2026-07-30T18:07:34.006Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Canary redeem | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk | 436200007 | 2026-07-30T18:07:34.006Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.performed | boolean | true |
| $.verified\_at | string | 2026-07-30T18:07:34.006Z |
| $.verified\_at\_slot | string | 436200007 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.runtime\_config\_sha256 | string | 4854e3c010eb47683e33af655327f9e6ab436dc67893ff2596ef12be1c424127 |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.canary\_approval\_sha256 | string | 13d5151fb9b5b70b43ccc9f5cee5791e3a2f8047719a17dd53406ecb5a554046 |
| $.canary\_approval\_file\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.transaction\_journal\_sha256 | string | 52a03ada2bfab05068496979b487c34bcd639bef685c12f17eecc9abfc43c276 |
| $.lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.lookup\_table\_address | string | 5axj81KGJp18dsEq4kH22B7MvkossN8GfHXUVKaeSFUq |
| $.lookup\_table\_addresses\_sha256 | string | 7d392dca08ea64ef9b926d1b0fffda07b1a078c2389dd958fdb2f8ae727161e3 |
| $.primary\_rpc | string | https://mainnet.helius-rpc.com/&lt;redacted&gt; |
| $.secondary\_rpc | string | https://solana-mainnet.g.alchemy.com/&lt;redacted&gt; |
| $.canary\_asset\_symbol | string | USDC |
| $.canary\_asset\_mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.issued\_token\_mint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.principal | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.pathway\_id | string | 8888888888888888888888888888888888888888888888888888888888888888 |
| $.pathway\_policy | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.permission\_record | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.source\_asset\_token\_account | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.reserve\_asset\_token\_account | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.destination\_issued\_token\_account | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.mint\_amount | string | 1000000 |
| $.minted\_issued\_amount | string | 1000000 |
| $.redeem\_amount | string | 1000000 |
| $.redeemed\_asset\_amount | string | 1000000 |
| $.mint\_transaction.signature | string | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe |
| $.mint\_transaction.wire\_sha256 | string | 8f144636dd9d528c7a0725fef3fbeb1b52535bd72bb2b43119787838c2c5d363 |
| $.mint\_transaction.message\_sha256 | string | 3ed60dfd7ad676ff18b9766bce4ad7780d2312c237d41f8d29f975897be26ce9 |
| $.mint\_transaction.wire\_length | number | 461 |
| $.mint\_transaction.finalized.finalized\_slot | string | 436199950 |
| $.mint\_transaction.finalized.block\_time | number | 1785434812 |
| $.mint\_transaction.finalized.compute\_units\_consumed | string | 128899 |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[0] | string | BMeF8RNKgLsdk7FSD6tL9hsVTQc9md6Vim1oD4fQy8Mw |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[1] | string | HE3WfuAPV3DuUvQXRA2A3g97kW25sHe8E8cfgpvpMyhS |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[2] | string | DF7VmHRej1Fm7xrZuBqnGVU3jgkLtvotW43fJnNiQmX4 |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[3] | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[4] | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[5] | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[6] | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[7] | string | BWB53KgBqDZ75rMnEKohR3arDBtPtonppTx2RmjkqQ2r |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[8] | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[9] | string | TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[10] | string | AywndbWiaN8Qo6WWk3G1uMRJv8CAGFs3T4KxddpT3T4 |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[11] | string | 7XG757nav7dUxsda8f34JASKvNm3fn7hqQcbEPbPXbKS |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[12] | string | HB1SZ2BJRscwF7UeyhtB8jfACb2gxNsf4J49gq6TjYy6 |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[13] | string | DePRTku1292XFaviwwhikZmuPamBioUAPamwDCimUj7b |
| $.mint\_transaction.finalized.loaded\_readonly\_addresses[14] | string | EHNHJaKFrpN5nDSGeYkDsRcDVnAJ76SBZjsKdxjyxNg9 |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[0] | string | 5sPq2NzkiVD2SwWhtBh2mjXbVoDdxrYPLFEtYmsJegek |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[1] | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[2] | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[3] | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[4] | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[5] | string | 11111111111111111111111111111111 |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[6] | string | 3Xn8jX1sU8Be6WW2cwrsxGqDNXp9YNEGjUfj3ri7egXG |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[7] | string | Gm3gWu2YMPwczkWAtk1Djm9SohVVNxPCQ7c9mVGSwkDC |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[8] | string | 6RJqto8AN4u6UZqsxgVqc2YABBtuc6JBKYnUS1h2grsB |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[9] | string | E12hNPmW2zjaXpGo5CjBqkjyf4nfo6kxqcz3FNESEZZw |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[10] | string | FGNaiUzNSRHn8LDN2qYmdoRhAzovqYMTGvgqLJCVjrUP |
| $.mint\_transaction.finalized.loaded\_writable\_addresses[11] | string | BnLSJ74V7iBGkgtftwaeJP2fD2XuVHMtewYmpsXnstgz |
| $.mint\_transaction.finalized.event.event\_kind | number | 1 |
| $.mint\_transaction.finalized.event.sequence\_nonce | string | 38 |
| $.mint\_transaction.finalized.event.chancery | string | 5sPq2NzkiVD2SwWhtBh2mjXbVoDdxrYPLFEtYmsJegek |
| $.mint\_transaction.finalized.event.slot | string | 436199950 |
| $.mint\_transaction.finalized.event.unix\_timestamp | string | 1785434812 |
| $.mint\_transaction.finalized.event.pathway\_id | string | 8888888888888888888888888888888888888888888888888888888888888888 |
| $.mint\_transaction.finalized.event.settlement\_mode | number | 0 |
| $.mint\_transaction.finalized.event.principal\_a | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.mint\_transaction.finalized.event.principal\_b | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.mint\_transaction.finalized.event.executor | string | 11111111111111111111111111111111 |
| $.mint\_transaction.finalized.event.asset\_mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.mint\_transaction.finalized.event.issued\_token\_mint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.mint\_transaction.finalized.event.source\_account | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.mint\_transaction.finalized.event.destination\_account | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.mint\_transaction.finalized.event.gross\_amount\_in | string | 1000000 |
| $.mint\_transaction.finalized.event.gross\_amount\_out | string | 1000000 |
| $.mint\_transaction.finalized.event.fee\_amount | string | 0 |
| $.mint\_transaction.finalized.event.rebate\_amount | string | 0 |
| $.mint\_transaction.finalized.event.net\_amount | string | 1000000 |
| $.mint\_transaction.finalized.event.status\_flags | string | 1 |
| $.mint\_transaction.finalized.event.reason\_code | number | 0 |
| $.mint\_transaction.finalized.event.actual\_asset\_amount\_in | string | 1000000 |
| $.mint\_transaction.finalized.event.actual\_fee\_recipient\_amount | string | 0 |
| $.mint\_transaction.finalized.canonical\_event.event\_authority | string | HE3WfuAPV3DuUvQXRA2A3g97kW25sHe8E8cfgpvpMyhS |
| $.mint\_transaction.finalized.canonical\_event.data\_sha256 | string | 5e0203b7470ef5059ae4f25be1cef2659e68a894015f669fab9d62bd6d6f277a |
| $.mint\_transaction.finalized.canonical\_event.parent\_instruction\_index | number | 2 |
| $.mint\_transaction.finalized.canonical\_event.stack\_height | number | 2 |
| $.redeem\_transaction.signature | string | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk |
| $.redeem\_transaction.wire\_sha256 | string | 43f67012b6100f563a00ff1e164a47b703ace2691618a3733ac35d85c4d71348 |
| $.redeem\_transaction.message\_sha256 | string | c846d7178ba73b532572d1329a5da3c2ada1e57305f6becc460debd87f7c8e6f |
| $.redeem\_transaction.wire\_length | number | 461 |
| $.redeem\_transaction.finalized.finalized\_slot | string | 436199996 |
| $.redeem\_transaction.finalized.block\_time | number | 1785434833 |
| $.redeem\_transaction.finalized.compute\_units\_consumed | string | 94596 |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[0] | string | BMeF8RNKgLsdk7FSD6tL9hsVTQc9md6Vim1oD4fQy8Mw |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[1] | string | HE3WfuAPV3DuUvQXRA2A3g97kW25sHe8E8cfgpvpMyhS |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[2] | string | DF7VmHRej1Fm7xrZuBqnGVU3jgkLtvotW43fJnNiQmX4 |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[3] | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[4] | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[5] | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[6] | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[7] | string | 8anxfyoftY9hPwxdvReet2beFS2HXjcXraPEamo4nGyB |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[8] | string | TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[9] | string | TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[10] | string | AywndbWiaN8Qo6WWk3G1uMRJv8CAGFs3T4KxddpT3T4 |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[11] | string | 7XG757nav7dUxsda8f34JASKvNm3fn7hqQcbEPbPXbKS |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[12] | string | HB1SZ2BJRscwF7UeyhtB8jfACb2gxNsf4J49gq6TjYy6 |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[13] | string | FYvZvktoDu5iyQLknf1qMSZmFHhiCpBBJ1k8AEzCEvgn |
| $.redeem\_transaction.finalized.loaded\_readonly\_addresses[14] | string | EHNHJaKFrpN5nDSGeYkDsRcDVnAJ76SBZjsKdxjyxNg9 |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[0] | string | 5sPq2NzkiVD2SwWhtBh2mjXbVoDdxrYPLFEtYmsJegek |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[1] | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[2] | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[3] | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[4] | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[5] | string | 11111111111111111111111111111111 |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[6] | string | 3Xn8jX1sU8Be6WW2cwrsxGqDNXp9YNEGjUfj3ri7egXG |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[7] | string | Gm3gWu2YMPwczkWAtk1Djm9SohVVNxPCQ7c9mVGSwkDC |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[8] | string | 6RJqto8AN4u6UZqsxgVqc2YABBtuc6JBKYnUS1h2grsB |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[9] | string | E12hNPmW2zjaXpGo5CjBqkjyf4nfo6kxqcz3FNESEZZw |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[10] | string | FGNaiUzNSRHn8LDN2qYmdoRhAzovqYMTGvgqLJCVjrUP |
| $.redeem\_transaction.finalized.loaded\_writable\_addresses[11] | string | BnLSJ74V7iBGkgtftwaeJP2fD2XuVHMtewYmpsXnstgz |
| $.redeem\_transaction.finalized.event.event\_kind | number | 2 |
| $.redeem\_transaction.finalized.event.sequence\_nonce | string | 39 |
| $.redeem\_transaction.finalized.event.chancery | string | 5sPq2NzkiVD2SwWhtBh2mjXbVoDdxrYPLFEtYmsJegek |
| $.redeem\_transaction.finalized.event.slot | string | 436199996 |
| $.redeem\_transaction.finalized.event.unix\_timestamp | string | 1785434833 |
| $.redeem\_transaction.finalized.event.pathway\_id | string | 8888888888888888888888888888888888888888888888888888888888888888 |
| $.redeem\_transaction.finalized.event.settlement\_mode | number | 0 |
| $.redeem\_transaction.finalized.event.principal\_a | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.redeem\_transaction.finalized.event.principal\_b | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.redeem\_transaction.finalized.event.executor | string | 11111111111111111111111111111111 |
| $.redeem\_transaction.finalized.event.asset\_mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.redeem\_transaction.finalized.event.issued\_token\_mint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.redeem\_transaction.finalized.event.source\_account | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.redeem\_transaction.finalized.event.destination\_account | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.redeem\_transaction.finalized.event.gross\_amount\_in | string | 1000000 |
| $.redeem\_transaction.finalized.event.gross\_amount\_out | string | 1000000 |
| $.redeem\_transaction.finalized.event.fee\_amount | string | 0 |
| $.redeem\_transaction.finalized.event.rebate\_amount | string | 0 |
| $.redeem\_transaction.finalized.event.net\_amount | string | 1000000 |
| $.redeem\_transaction.finalized.event.status\_flags | string | 1 |
| $.redeem\_transaction.finalized.event.reason\_code | number | 0 |
| $.redeem\_transaction.finalized.event.actual\_asset\_amount\_in | string | 0 |
| $.redeem\_transaction.finalized.event.actual\_fee\_recipient\_amount | string | 0 |
| $.redeem\_transaction.finalized.canonical\_event.event\_authority | string | HE3WfuAPV3DuUvQXRA2A3g97kW25sHe8E8cfgpvpMyhS |
| $.redeem\_transaction.finalized.canonical\_event.data\_sha256 | string | 04b4006a4f56dcb7b76c4213d4af742d4310ba6a5409bbd38c7f1dca1f1c974c |
| $.redeem\_transaction.finalized.canonical\_event.parent\_instruction\_index | number | 2 |
| $.redeem\_transaction.finalized.canonical\_event.stack\_height | number | 2 |
| $.baseline.observed\_at\_slot | string | 436199905 |
| $.baseline.source\_asset | string | 5000000 |
| $.baseline.reserve\_asset | string | 0 |
| $.baseline.destination\_issued | string | 0 |
| $.baseline.issued\_supply | string | 0 |
| $.baseline.usage\_windows[0].address | string | 3Xn8jX1sU8Be6WW2cwrsxGqDNXp9YNEGjUfj3ri7egXG |
| $.baseline.usage\_windows[0].labels[0] | string | pathway.hourly\_usage\_window |
| $.baseline.usage\_windows[0].window\_kind | number | 0 |
| $.baseline.usage\_windows[0].window\_start\_unix\_timestamp | string | 1785204000 |
| $.baseline.usage\_windows[0].gross\_in | string | 0 |
| $.baseline.usage\_windows[0].gross\_output\_amount | string | 0 |
| $.baseline.usage\_windows[0].net\_flow | string | 0 |
| $.baseline.usage\_windows[0].action\_count | number | 0 |
| $.baseline.usage\_windows[1].address | string | 6RJqto8AN4u6UZqsxgVqc2YABBtuc6JBKYnUS1h2grsB |
| $.baseline.usage\_windows[1].labels[0] | string | pathway.weekly\_usage\_window |
| $.baseline.usage\_windows[1].window\_kind | number | 2 |
| $.baseline.usage\_windows[1].window\_start\_unix\_timestamp | string | 1784764800 |
| $.baseline.usage\_windows[1].gross\_in | string | 0 |
| $.baseline.usage\_windows[1].gross\_output\_amount | string | 0 |
| $.baseline.usage\_windows[1].net\_flow | string | 0 |
| $.baseline.usage\_windows[1].action\_count | number | 0 |
| $.baseline.usage\_windows[2].address | string | BnLSJ74V7iBGkgtftwaeJP2fD2XuVHMtewYmpsXnstgz |
| $.baseline.usage\_windows[2].labels[0] | string | counterparty.daily\_usage\_window |
| $.baseline.usage\_windows[2].window\_kind | number | 1 |
| $.baseline.usage\_windows[2].window\_start\_unix\_timestamp | string | 1785283200 |
| $.baseline.usage\_windows[2].gross\_in | string | 0 |
| $.baseline.usage\_windows[2].gross\_output\_amount | string | 0 |
| $.baseline.usage\_windows[2].net\_flow | string | 0 |
| $.baseline.usage\_windows[2].action\_count | number | 0 |
| $.baseline.usage\_windows[3].address | string | E12hNPmW2zjaXpGo5CjBqkjyf4nfo6kxqcz3FNESEZZw |
| $.baseline.usage\_windows[3].labels[0] | string | pathway.monthly\_usage\_window |
| $.baseline.usage\_windows[3].window\_kind | number | 3 |
| $.baseline.usage\_windows[3].window\_start\_unix\_timestamp | string | 1783296000 |
| $.baseline.usage\_windows[3].gross\_in | string | 0 |
| $.baseline.usage\_windows[3].gross\_output\_amount | string | 0 |
| $.baseline.usage\_windows[3].net\_flow | string | 0 |
| $.baseline.usage\_windows[3].action\_count | number | 0 |
| $.baseline.usage\_windows[4].address | string | FGNaiUzNSRHn8LDN2qYmdoRhAzovqYMTGvgqLJCVjrUP |
| $.baseline.usage\_windows[4].labels[0] | string | asset\_mint.daily\_usage\_window |
| $.baseline.usage\_windows[4].labels[1] | string | asset\_redeem.daily\_usage\_window |
| $.baseline.usage\_windows[4].window\_kind | number | 1 |
| $.baseline.usage\_windows[4].window\_start\_unix\_timestamp | string | 1785196800 |
| $.baseline.usage\_windows[4].gross\_in | string | 0 |
| $.baseline.usage\_windows[4].gross\_output\_amount | string | 0 |
| $.baseline.usage\_windows[4].net\_flow | string | 0 |
| $.baseline.usage\_windows[4].action\_count | number | 0 |
| $.baseline.usage\_windows[5].address | string | Gm3gWu2YMPwczkWAtk1Djm9SohVVNxPCQ7c9mVGSwkDC |
| $.baseline.usage\_windows[5].labels[0] | string | pathway.daily\_usage\_window |
| $.baseline.usage\_windows[5].window\_kind | number | 1 |
| $.baseline.usage\_windows[5].window\_start\_unix\_timestamp | string | 1785196800 |
| $.baseline.usage\_windows[5].gross\_in | string | 0 |
| $.baseline.usage\_windows[5].gross\_output\_amount | string | 0 |
| $.baseline.usage\_windows[5].net\_flow | string | 0 |
| $.baseline.usage\_windows[5].action\_count | number | 0 |
| $.current\_final\_state.observed\_at\_slot | string | 436200007 |
| $.current\_final\_state.source\_asset | string | 5000000 |
| $.current\_final\_state.reserve\_asset | string | 0 |
| $.current\_final\_state.destination\_issued | string | 0 |
| $.current\_final\_state.issued\_supply | string | 0 |
| $.current\_final\_state.usage\_windows[0].address | string | 3Xn8jX1sU8Be6WW2cwrsxGqDNXp9YNEGjUfj3ri7egXG |
| $.current\_final\_state.usage\_windows[0].labels[0] | string | pathway.hourly\_usage\_window |
| $.current\_final\_state.usage\_windows[0].window\_kind | number | 0 |
| $.current\_final\_state.usage\_windows[0].window\_start\_unix\_timestamp | string | 1785434400 |
| $.current\_final\_state.usage\_windows[0].gross\_in | string | 1000000 |
| $.current\_final\_state.usage\_windows[0].gross\_output\_amount | string | 1000000 |
| $.current\_final\_state.usage\_windows[0].net\_flow | string | 0 |
| $.current\_final\_state.usage\_windows[0].action\_count | number | 2 |
| $.current\_final\_state.usage\_windows[1].address | string | 6RJqto8AN4u6UZqsxgVqc2YABBtuc6JBKYnUS1h2grsB |
| $.current\_final\_state.usage\_windows[1].labels[0] | string | pathway.weekly\_usage\_window |
| $.current\_final\_state.usage\_windows[1].window\_kind | number | 2 |
| $.current\_final\_state.usage\_windows[1].window\_start\_unix\_timestamp | string | 1785369600 |
| $.current\_final\_state.usage\_windows[1].gross\_in | string | 1000000 |
| $.current\_final\_state.usage\_windows[1].gross\_output\_amount | string | 1000000 |
| $.current\_final\_state.usage\_windows[1].net\_flow | string | 0 |
| $.current\_final\_state.usage\_windows[1].action\_count | number | 2 |
| $.current\_final\_state.usage\_windows[2].address | string | BnLSJ74V7iBGkgtftwaeJP2fD2XuVHMtewYmpsXnstgz |
| $.current\_final\_state.usage\_windows[2].labels[0] | string | counterparty.daily\_usage\_window |
| $.current\_final\_state.usage\_windows[2].window\_kind | number | 1 |
| $.current\_final\_state.usage\_windows[2].window\_start\_unix\_timestamp | string | 1785369600 |
| $.current\_final\_state.usage\_windows[2].gross\_in | string | 1000000 |
| $.current\_final\_state.usage\_windows[2].gross\_output\_amount | string | 1000000 |
| $.current\_final\_state.usage\_windows[2].net\_flow | string | 0 |
| $.current\_final\_state.usage\_windows[2].action\_count | number | 2 |
| $.current\_final\_state.usage\_windows[3].address | string | E12hNPmW2zjaXpGo5CjBqkjyf4nfo6kxqcz3FNESEZZw |
| $.current\_final\_state.usage\_windows[3].labels[0] | string | pathway.monthly\_usage\_window |
| $.current\_final\_state.usage\_windows[3].window\_kind | number | 3 |
| $.current\_final\_state.usage\_windows[3].window\_start\_unix\_timestamp | string | 1783296000 |
| $.current\_final\_state.usage\_windows[3].gross\_in | string | 1000000 |
| $.current\_final\_state.usage\_windows[3].gross\_output\_amount | string | 1000000 |
| $.current\_final\_state.usage\_windows[3].net\_flow | string | 0 |
| $.current\_final\_state.usage\_windows[3].action\_count | number | 2 |
| $.current\_final\_state.usage\_windows[4].address | string | FGNaiUzNSRHn8LDN2qYmdoRhAzovqYMTGvgqLJCVjrUP |
| $.current\_final\_state.usage\_windows[4].labels[0] | string | asset\_mint.daily\_usage\_window |
| $.current\_final\_state.usage\_windows[4].labels[1] | string | asset\_redeem.daily\_usage\_window |
| $.current\_final\_state.usage\_windows[4].window\_kind | number | 1 |
| $.current\_final\_state.usage\_windows[4].window\_start\_unix\_timestamp | string | 1785369600 |
| $.current\_final\_state.usage\_windows[4].gross\_in | string | 1000000 |
| $.current\_final\_state.usage\_windows[4].gross\_output\_amount | string | 1000000 |
| $.current\_final\_state.usage\_windows[4].net\_flow | string | 0 |
| $.current\_final\_state.usage\_windows[4].action\_count | number | 2 |
| $.current\_final\_state.usage\_windows[5].address | string | Gm3gWu2YMPwczkWAtk1Djm9SohVVNxPCQ7c9mVGSwkDC |
| $.current\_final\_state.usage\_windows[5].labels[0] | string | pathway.daily\_usage\_window |
| $.current\_final\_state.usage\_windows[5].window\_kind | number | 1 |
| $.current\_final\_state.usage\_windows[5].window\_start\_unix\_timestamp | string | 1785369600 |
| $.current\_final\_state.usage\_windows[5].gross\_in | string | 1000000 |
| $.current\_final\_state.usage\_windows[5].gross\_output\_amount | string | 1000000 |
| $.current\_final\_state.usage\_windows[5].net\_flow | string | 0 |
| $.current\_final\_state.usage\_windows[5].action\_count | number | 2 |
| $.reconciliation | string | CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED |


### Canary independent verification evidence - .mainnet/canary-independent-verification-evidence.json

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | canary-independent-verification-evidence |
| Source path | .mainnet/canary-independent-verification-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-independent-verification-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 16368 bytes |
| SHA-256 | 2df826f575d321f809d4becfb3f75391faecd40c9a66642861136abd5ca546dc |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.performed | boolean | true |
| $.reconciliation | string | CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.performed | boolean | true |
| $.verified\_at | string | 2026-07-30T18:16:29.998Z |
| $.verified\_at\_slot | string | 436201275 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.runtime\_config\_sha256 | string | 4854e3c010eb47683e33af655327f9e6ab436dc67893ff2596ef12be1c424127 |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.canary\_approval\_sha256 | string | 13d5151fb9b5b70b43ccc9f5cee5791e3a2f8047719a17dd53406ecb5a554046 |
| $.canary\_approval\_file\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.transaction\_journal\_sha256 | string | 52a03ada2bfab05068496979b487c34bcd639bef685c12f17eecc9abfc43c276 |
| $.lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.lookup\_table\_address | string | 5axj81KGJp18dsEq4kH22B7MvkossN8GfHXUVKaeSFUq |
| $.lookup\_table\_addresses\_sha256 | string | 7d392dca08ea64ef9b926d1b0fffda07b1a078c2389dd958fdb2f8ae727161e3 |
| $.primary\_rpc | string | https://mainnet.helius-rpc.com/&lt;redacted&gt; |
| $.secondary\_rpc | string | https://solana-mainnet.g.alchemy.com/&lt;redacted&gt; |
| $.canary\_asset\_symbol | string | USDC |
| $.canary\_asset\_mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.issued\_token\_mint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.principal | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.pathway\_id | string | 8888888888888888888888888888888888888888888888888888888888888888 |
| $.pathway\_policy | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.permission\_record | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.source\_asset\_token\_account | string | 9t2SZ19xGn3vkdfecLtrvgBuHJLyyJVeRdJTa4CcGxnQ |
| $.reserve\_asset\_token\_account | string | DsqFVh7MTDpj5P7pv95zyBMihVhctUh7o76E46M3bsr2 |
| $.destination\_issued\_token\_account | string | 7pgh8jcnpZdMZFyzCCB8jJA5hwsF6vWuQu1Byx8iDXBW |
| $.mint\_amount | string | 1000000 |
| $.minted\_issued\_amount | string | 1000000 |
| $.redeem\_amount | string | 1000000 |
| $.redeemed\_asset\_amount | string | 1000000 |
| $.mint\_transaction | object | Object (5 fields) |
| $.redeem\_transaction | object | Object (5 fields) |
| $.baseline | object | Object (6 fields) |
| $.current\_final\_state | object | Object (6 fields) |
| $.reconciliation | string | CHAIN\_DERIVED\_EXACT\_ROUND\_TRIP\_VERIFIED |


### Activation verification evidence - .mainnet/mainnet-activation-evidence.json

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | activation-verification-evidence |
| Source path | .mainnet/mainnet-activation-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 6248 bytes |
| SHA-256 | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.current\_authority\_posture | string | SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES |
| $.monitoring\_and\_reconciliation\_ready | boolean | true |
| $.reserve\_outflow\_posture | string | DISABLED\_CANARY |
| $.asset\_posture | string | CANARY\_ACTIVE |

#### Transactions

| Action | Signature | Slot | Block time | Status | Program ID |
|---|---|---|---|---|---|
| Verified canary mint | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe | 436201295 | 2026-07-30T18:16:36.313Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Verified canary redeem | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk | 436201295 | 2026-07-30T18:16:36.313Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |

#### Actions and changes

| Action | Kind | Status | Target | Change ID |
|---|---|---|---|---|
| register USDC reserve destination | Not recorded | CONSUMED | 52TpQFnzy6kBUyZTwbdLwGLhD7Mo7mpnN6XYXtT2WJW1 | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP | Not recorded | CONSUMED | Eb1AyYPAFeBWcZBKy4wTDtTZ83YbbZgvcWgvuMRG4f8f | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| activate USDC canary AssetConfig | Not recorded | CONSUMED | 5XdHssreHRC8wfuh4e9WTgcbSEWLtFDpPiPW64uLma3a | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-07-30T18:16:36.313Z |
| $.verified\_at\_slot | string | 436201295 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.activation\_preflight\_evidence\_sha256 | string | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.activation\_approval\_sha256 | string | aef490a778f824fb39d89a5b672d40705deb002aa2b98a503fbd242363e9c62e |
| $.activation\_approval\_file\_sha256 | string | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |
| $.canary\_approval\_sha256 | string | 13d5151fb9b5b70b43ccc9f5cee5791e3a2f8047719a17dd53406ecb5a554046 |
| $.canary\_approval\_file\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.current\_authority\_posture | string | SETUP\_AUTHORITY\_CONTROLS\_ALL\_CHANCERY\_ROLES |
| $.current\_program\_upgrade\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.monitoring\_and\_reconciliation\_ready | boolean | true |
| $.issued\_token\_ready\_for\_settlement | boolean | true |
| $.max\_extension\_observation\_age\_slots | string | 0 |
| $.global\_pause | string | CLEAR |
| $.cross\_chain | string | DISABLED |
| $.canary\_active\_collateral\_assets | number | 1 |
| $.policies.fee | object | {} |
| $.policies.limit["2222222222222222222222222222222222222222222222222222222222222222"] | string | HB1SZ2BJRscwF7UeyhtB8jfACb2gxNsf4J49gq6TjYy6 |
| $.policies.limit["3333333333333333333333333333333333333333333333333333333333333333"] | string | DePRTku1292XFaviwwhikZmuPamBioUAPamwDCimUj7b |
| $.policies.limit["4444444444444444444444444444444444444444444444444444444444444444"] | string | FYvZvktoDu5iyQLknf1qMSZmFHhiCpBBJ1k8AEzCEvgn |
| $.policies.limit["5555555555555555555555555555555555555555555555555555555555555555"] | string | EHNHJaKFrpN5nDSGeYkDsRcDVnAJ76SBZjsKdxjyxNg9 |
| $.policies.limit["6666666666666666666666666666666666666666666666666666666666666666"] | string | 4vCLw2brPtvQeN1huYcxmhkW1wdqnT1TYfQtoiS2XJPH |
| $.policies.settlement | object | {} |
| $.policies.pathway["8888888888888888888888888888888888888888888888888888888888888888"] | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.reserve\_destinations[0].asset\_symbol | string | USDC |
| $.reserve\_destinations[0].address | string | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| $.reserve\_destinations[0].destination\_token\_account | string | EArZ81SN2ph8FKL4X8KUS95DGHUCZsupMWZtFX1NySeq |
| $.reserve\_destinations[0].status | string | DISABLED\_CANARY |
| $.reserve\_outflow\_posture | string | DISABLED\_CANARY |
| $.permissions[0].address | string | HLk2V2z3q2zwqYiCvZNT3tbw9zAj6Kty3p5JNJPSDux7 |
| $.permissions[0].subject | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.permissions[0].scope\_key | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.assets.USDv.mint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.assets.USDv.asset\_config | string | 7RRCdBB8qKciyBjTHauN6TzMEWxukPUM4QypNHy4kT9i |
| $.assets.USDv.mode | string | WIND\_DOWN |
| $.assets.USDv.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDC.mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.assets.USDC.asset\_config | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.assets.USDC.mode | string | ACTIVE |
| $.assets.USDC.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDT.mint | string | Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB |
| $.assets.USDT.asset\_config | string | 7WR3wkoQ48u5cCzFL7RyeVG86RcBBAAr6dbDrC4fkWWQ |
| $.assets.USDT.mode | string | WIND\_DOWN |
| $.assets.USDT.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDG.mint | string | 2u1tszSeqZ3qBWF3uNGPFc8TzMk2tdiwknnRMWGWjGWH |
| $.assets.USDG.asset\_config | string | 6tocYVTaHuNp1FmKuMHynyCtaEj2kF4kzEQUXgu3QuDm |
| $.assets.USDG.mode | string | WIND\_DOWN |
| $.assets.USDG.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.PYUSD.mint | string | 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo |
| $.assets.PYUSD.asset\_config | string | AWb5qoz7hyaWqQk4Tj7yVyNZLGhW8RpXwG68wK7ePPPd |
| $.assets.PYUSD.mode | string | WIND\_DOWN |
| $.assets.PYUSD.max\_extension\_observation\_age\_slots | string | 0 |
| $.pending\_changes[0].address | string | 52TpQFnzy6kBUyZTwbdLwGLhD7Mo7mpnN6XYXtT2WJW1 |
| $.pending\_changes[0].description | string | register USDC reserve destination |
| $.pending\_changes[0].change\_id | string | 35bcd6ac139bf86021d59abeaa46aa51922c9fedd46b54b8a4eb495fda843321 |
| $.pending\_changes[0].status | string | CONSUMED |
| $.pending\_changes[1].address | string | Eb1AyYPAFeBWcZBKy4wTDtTZ83YbbZgvcWgvuMRG4f8f |
| $.pending\_changes[1].description | string | grant canary permission to 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.pending\_changes[1].change\_id | string | 81437790d8b51cfb198a699ccc68d1a3d95ce0da3f411ac82f6ebffb0917119e |
| $.pending\_changes[1].status | string | CONSUMED |
| $.pending\_changes[2].address | string | 5XdHssreHRC8wfuh4e9WTgcbSEWLtFDpPiPW64uLma3a |
| $.pending\_changes[2].description | string | activate USDC canary AssetConfig |
| $.pending\_changes[2].change\_id | string | f0938014224c26253b3621dff55c5c500244ba9b487b41508e4889f0ea0b45c2 |
| $.pending\_changes[2].status | string | CONSUMED |
| $.asset\_posture | string | CANARY\_ACTIVE |
| $.settlement\_activation | string | PERFORMED\_CANARY |
| $.canary\_execution\_evidence\_sha256 | string | 45e6d52185bbf62b70e7e9864304a48baa4b905283e4a8b1e21229603a822c49 |
| $.canary\_independent\_verification\_evidence\_sha256 | string | 2df826f575d321f809d4becfb3f75391faecd40c9a66642861136abd5ca546dc |
| $.canary\_transaction\_journal\_sha256 | string | 52a03ada2bfab05068496979b487c34bcd639bef685c12f17eecc9abfc43c276 |
| $.canary\_lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.canary\_mint\_transaction\_signature | string | 2XB81vGomMF1FPkwoZtghkJ6KtAVWPpKsX1GnR7LSctw1P7Mpf2aZXaCUf3uKodDaiD2ATNoFMAreXBBnCK7vhKe |
| $.canary\_redeem\_transaction\_signature | string | 3PFQEEmosQKgEpYYP393riPFjQSp2A786yfdfQbHSBWMLRrCHeH5pDNRUhn2KkUrnnMDS6HD295XcDiG8nxd4Dsk |
| $.authority\_handoff | string | NOT\_PERFORMED |
| $.program\_upgrade\_authority\_handoff | string | NOT\_PERFORMED |


### Authority ceremony progress - .mainnet/authority-ceremony-progress.json

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | authority-ceremony-progress |
| Source path | .mainnet/authority-ceremony-progress.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/authority-ceremony-progress.json |
| Media type | application/json |
| Report detail | full |
| Size | 1530 bytes |
| SHA-256 | 315f6d675b6b1b10639c7cfd132fe269f45f0a276163439e64b09c63d7479a91 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | NON\_GOVERNANCE\_FINAL\_GOVERNANCE\_PENDING |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.observed\_at | string | 2026-08-06T14:03:34.876Z |
| $.observed\_at\_slot | string | 437596852 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.bootstrap\_plan\_file\_sha256 | string | cbed1f6326439d520c90e12324febd654be587d200a0ce77a78d170057f80261 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.activation\_evidence\_sha256 | string | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| $.authority\_handoff\_approval\_sha256 | string | 43dc1a91d8935a2c3cb82a0ccdc5fa938591041827d95a04aedd2e38721c1f41 |
| $.authority\_handoff\_approval\_file\_sha256 | string | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |
| $.non\_governance\_authorities.operations | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.non\_governance\_authorities.emergency | string | 32W3GbcTPb8J1mhrqrZrUETQkKv5FeigZpAmcoitNxkk |
| $.non\_governance\_authorities.enforcement | string | 8aV9vKcUZHzcqHMmSN8HtYkWPviariX7YyfxSRzF5Q3K |
| $.non\_governance\_authorities.insurance\_admin | string | AHSG9gmossBk6Bm8heSXHxAJ6qJPeWUzwcv29Z5WQPb7 |
| $.governance\_before | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.governance\_target | string | 5XW6L6Qde5ppeB82rZ9aUW1DqyXh3bknmz5WEc15jWq9 |
| $.stage | string | NON\_GOVERNANCE\_FINAL\_GOVERNANCE\_PENDING |
| $.authority\_handoff | string | IN\_PROGRESS |
| $.program\_upgrade\_authority\_handoff | string | NOT\_PERFORMED |


### Authority ceremony evidence - .mainnet/authority-ceremony.json

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | authority-ceremony-evidence |
| Source path | .mainnet/authority-ceremony.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/authority-ceremony.json |
| Media type | application/json |
| Report detail | full |
| Size | 3895 bytes |
| SHA-256 | 3d5b40b43cfef9415446fc9e28d5106f57a769aeecedfa1b400b061a578e7cbb |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.completed\_at | string | 2026-08-06T14:10:53.446Z |
| $.completed\_at\_slot | string | 437597880 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.activation\_evidence\_sha256 | string | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| $.authority\_handoff\_approval\_sha256 | string | 43dc1a91d8935a2c3cb82a0ccdc5fa938591041827d95a04aedd2e38721c1f41 |
| $.authority\_handoff\_approval\_file\_sha256 | string | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |
| $.authority\_handoff\_approved\_by | string | Joshua |
| $.authority\_handoff\_approved\_at\_utc | string | 2026-08-05T13:40:38.129Z |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.governance\_last\_progress\_sha256 | string | 315f6d675b6b1b10639c7cfd132fe269f45f0a276163439e64b09c63d7479a91 |
| $.governance\_last\_progress\_observed\_at\_slot | string | 437596852 |
| $.authority\_timelock\_slots | string | 9000 |
| $.authorities.operations | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.authorities.emergency | string | 32W3GbcTPb8J1mhrqrZrUETQkKv5FeigZpAmcoitNxkk |
| $.authorities.enforcement | string | 8aV9vKcUZHzcqHMmSN8HtYkWPviariX7YyfxSRzF5Q3K |
| $.authorities.insurance\_admin | string | AHSG9gmossBk6Bm8heSXHxAJ6qJPeWUzwcv29Z5WQPb7 |
| $.authorities.governance | string | 5XW6L6Qde5ppeB82rZ9aUW1DqyXh3bknmz5WEc15jWq9 |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.acceptance\_order[0] | string | non\_governance\_complete |
| $.acceptance\_order[1] | string | governance |
| $.governance\_accepted\_last | boolean | true |
| $.governance\_accepted\_after\_non\_governance\_progress | boolean | true |
| $.program\_upgrade\_authority\_handoff | string | NOT\_PERFORMED |
| $.authority\_handoff | string | COMPLETE |
| $.external\_transaction\_requests\_supported | boolean | true |
| $.squads\_v4\_custody | string | FOUR\_DISTINCT\_MULTISIGS |
| $.squads\_v4\_multisig\_addresses.program\_upgrade\_authority | string | 4hFbN3HSmz4vBVNsv3MP8DfaKJKjAunrfzaXmQ4x1pQP |
| $.squads\_v4\_multisig\_addresses.governance | string | 69EGL7EnwL5gGCGsf1m4Rp5tzi6dm5TmfCL32WgjRWzD |
| $.squads\_v4\_multisig\_addresses.operations | string | 5xhpNfxUtFYDn4A4d1FhcCWP8E52JQJf9iwCmip78axG |
| $.squads\_v4\_multisig\_addresses.emergency | string | uRd4UGLznc2YW2N6bVvVxwaRCCKwEfuG2VuokRfajNQ |
| $.squads\_v4\_policy\_sha256s.program\_upgrade\_authority | string | 5f9fbaafe5f0c83b75fa59ce920cda135aeebcfdbe5768031a5e0487dea123ed |
| $.squads\_v4\_policy\_sha256s.governance | string | c5d0169925dfeaa22fcaca6861b585d0c0f85a2c6ed75da4dc8ce1b3f18f214a |
| $.squads\_v4\_policy\_sha256s.operations | string | ef60891bbc7b8f489e786e8d0f8a8584491b596f844b44b7002108583824565d |
| $.squads\_v4\_policy\_sha256s.emergency | string | d6e1a820d444c7f02bdabd0707a1459f2e6cf8fd426f2e535cdab0272fbdc697 |
| $.squads\_v4\_transaction\_requests.accept\_operations | string | ae92eb5184c1d22cef27b5596cc3b33aed153a0f4e4c12e791eb34ae62097bb1 |
| $.squads\_v4\_transaction\_requests.accept\_emergency | string | f3a4e77b6f308a5c46a69b5a2cb79f25340b1fcac17b850fc88e5f08fc1d2570 |
| $.squads\_v4\_transaction\_requests.accept\_governance | string | f89896b8221e5b4f3d584ff5c17ce4b3d5cc0f52911aaa80c8018d1c8042c720 |
| $.squads\_v4\_transaction\_requests.accept\_enforcement | string | d560e0a1108da9bc89339760dd20fcabdad2248a00191448cefcdadbb7de5703 |
| $.squads\_v4\_transaction\_requests.accept\_insurance\_admin | string | b7ea97d9d3844feaaaf46a3a75230789d2d858cd4f0ea472042be2d053d7c94f |
| $.squads\_v4\_transaction\_journals.accept\_operations | string | 7bcfb6c785011e6c9adc77e5d5fc55dec73eefc9162afea1b2eae787f8bf5e90 |
| $.squads\_v4\_transaction\_journals.accept\_emergency | string | b7ab4bed41e7eef2801b7cc12038757ef590aa5ee019c174b1784124e21990c0 |
| $.squads\_v4\_transaction\_journals.accept\_governance | string | 28013bf098890c08086fadd4cf72def2d07c4041c528575bc47af9fdfe2236d4 |
| $.squads\_v4\_transaction\_journals.accept\_enforcement | string | 869130b9cfc9fe9e27b6be9b6bd13c799b48cfc5aafb65662710831c4ac821aa |
| $.squads\_v4\_transaction\_journals.accept\_insurance\_admin | string | 9d8f80c9388c63b27c4da1c843fe149112bdd3a84b7623a9b7c2d3954375fc55 |


### Final program metadata evidence - .mainnet/pmp-final-evidence.json

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | final-program-metadata-evidence |
| Source path | .mainnet/pmp-final-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/pmp-final-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 1339 bytes |
| SHA-256 | 90b36b28c5049cb433cf972f26915a0a31aac233100f783eae43f921f196db9e |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.verified\_at | string | 2026-08-06T18:13:10.149Z |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.verification | string | live-refetch-final-activation |
| $.records[0].seed | string | idl |
| $.records[0].sourcePath | string | /mnt/f/solomon-labs/labs-code/chancery/programs/chancery/idl/idl.json |
| $.records[0].sourceSha256 | string | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |
| $.records[0].fetchedPath | string | /mnt/f/solomon-labs/labs-code/chancery/.mainnet/pmp-idl-readback-primary-idl.json |
| $.records[0].fetchedSha256 | string | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |
| $.records[0].canonicalContentSha256 | string | c51e52dabca154e531e2cb228bacecefe71ac59bba51053d31f50d533f94ca9a |
| $.records[1].seed | string | security |
| $.records[1].sourcePath | string | /mnt/f/solomon-labs/labs-code/chancery/artifacts/security.json |
| $.records[1].sourceSha256 | string | f62e6b1c1c833ff501653cfacf440bddbe05baaeafcdc623252bd7b3f8a5d457 |
| $.records[1].fetchedPath | string | /mnt/f/solomon-labs/labs-code/chancery/.mainnet/pmp-security-readback-primary-security.json |
| $.records[1].fetchedSha256 | string | f62e6b1c1c833ff501653cfacf440bddbe05baaeafcdc623252bd7b3f8a5d457 |
| $.records[1].canonicalContentSha256 | string | f85f1a4413e9312dabef92875d80f0c2a35dbb4e0fc05dd7bcf3ec3b51897cc6 |


### Final deployment evidence - .mainnet/final-deployment-evidence.json

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | final-deployment-evidence |
| Source path | .mainnet/final-deployment-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/final-deployment-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 6237 bytes |
| SHA-256 | 6fcccd19da2d763375152401f8b4d817558d567be3d64d64fc2448bfbe31891d |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.reserve\_outflow\_posture | string | DISABLED\_CANARY |
| $.asset\_posture | string | CANARY\_ACTIVE |
| $.production\_runtime\_readiness | string | EVIDENCED |

#### Transactions

| Action | Signature | Slot | Block time | Status | Program ID |
|---|---|---|---|---|---|
| ProgramData authority transfer readback | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ | 437599012 | 2026-08-06T18:15:07.658Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.verified\_at | string | 2026-08-06T18:15:07.658Z |
| $.verified\_at\_slot | string | 437632594 |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.live\_elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.live\_upgrade\_authority | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.sbf\_manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.release\_test\_receipt\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.final\_state\_digest | string | f998dc9c3256029e4ec818df611026a22b42b1a6c38b49f3cbb6f7e30e7b2322 |
| $.final\_state\_account\_count | number | 25 |
| $.bootstrap\_pmp\_evidence\_sha256 | string | bf173fee1cd6ebd193fa82f2150b00be79a25926a336894526987fbdbf73cb94 |
| $.final\_pmp\_evidence\_sha256 | string | 90b36b28c5049cb433cf972f26915a0a31aac233100f783eae43f921f196db9e |
| $.inert\_binary\_deployment\_approval\_sha256 | string | 4f23fd8265cb116c6fec19c9ef1e23ee206599d8aeada4201898ac5018d57724 |
| $.inert\_binary\_deployment\_approval\_file\_sha256 | string | b9e81a8d0bc93e2f5af9b4c83cbc7779cabc988c1f068eaab2685cd3770e83a3 |
| $.inert\_binary\_deployment\_evidence\_sha256 | string | 68a0ca969f2228582437f281b9d1073a9be989ab7a47f0b6538c1c0bb7bc78c0 |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.activation\_preflight\_evidence\_sha256 | string | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| $.activation\_preparation\_evidence\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.activation\_approval\_sha256 | string | aef490a778f824fb39d89a5b672d40705deb002aa2b98a503fbd242363e9c62e |
| $.activation\_approval\_file\_sha256 | string | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |
| $.canary\_approval\_sha256 | string | 13d5151fb9b5b70b43ccc9f5cee5791e3a2f8047719a17dd53406ecb5a554046 |
| $.canary\_approval\_file\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.canary\_execution\_evidence\_sha256 | string | 45e6d52185bbf62b70e7e9864304a48baa4b905283e4a8b1e21229603a822c49 |
| $.canary\_independent\_verification\_evidence\_sha256 | string | 2df826f575d321f809d4becfb3f75391faecd40c9a66642861136abd5ca546dc |
| $.canary\_transaction\_journal\_sha256 | string | 52a03ada2bfab05068496979b487c34bcd639bef685c12f17eecc9abfc43c276 |
| $.ceremony\_lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.activation\_evidence\_sha256 | string | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| $.authority\_handoff\_approval\_sha256 | string | 43dc1a91d8935a2c3cb82a0ccdc5fa938591041827d95a04aedd2e38721c1f41 |
| $.authority\_handoff\_approval\_file\_sha256 | string | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |
| $.governance\_last\_progress\_sha256 | string | 315f6d675b6b1b10639c7cfd132fe269f45f0a276163439e64b09c63d7479a91 |
| $.authority\_ceremony\_sha256 | string | 3d5b40b43cfef9415446fc9e28d5106f57a769aeecedfa1b400b061a578e7cbb |
| $.programdata\_handoff\_approval\_sha256 | string | fc8ab5a854ec12e7dc31a924f0d000c3acf25c0c945f83422070e1ea02bab60d |
| $.programdata\_handoff\_approval\_file\_sha256 | string | f3525a890bc71ee0d1cc81647f4287ea920df95a57dd1db19bb7b7ea29d837fd |
| $.programdata\_control\_proof\_sha256 | string | 2922f55a121128c5709fd1ccc1bc2a07dd90a0b5b1d41264ca836627d5af0012 |
| $.program\_upgrade\_authority\_sha256 | string | ea43737e2892c3b82d4762d5e651bedc49a563db4fd8ffc3d36942202cfbf517 |
| $.program\_upgrade\_authority\_transfer\_signature | string | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ |
| $.program\_upgrade\_authority\_transfer\_slot | string | 437599012 |
| $.authorities.governance | string | 5XW6L6Qde5ppeB82rZ9aUW1DqyXh3bknmz5WEc15jWq9 |
| $.authorities.operations | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.authorities.emergency | string | 32W3GbcTPb8J1mhrqrZrUETQkKv5FeigZpAmcoitNxkk |
| $.authorities.enforcement | string | 8aV9vKcUZHzcqHMmSN8HtYkWPviariX7YyfxSRzF5Q3K |
| $.authorities.insurance\_admin | string | AHSG9gmossBk6Bm8heSXHxAJ6qJPeWUzwcv29Z5WQPb7 |
| $.assets.USDv.mint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.assets.USDv.asset\_config | string | 7RRCdBB8qKciyBjTHauN6TzMEWxukPUM4QypNHy4kT9i |
| $.assets.USDv.mode | string | WIND\_DOWN |
| $.assets.USDv.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDC.mint | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.assets.USDC.asset\_config | string | 3r4BhwU96knb1sfuWYEqye9agWt8SzPu4UzXpL7WLfkJ |
| $.assets.USDC.mode | string | ACTIVE |
| $.assets.USDC.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDT.mint | string | Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB |
| $.assets.USDT.asset\_config | string | 7WR3wkoQ48u5cCzFL7RyeVG86RcBBAAr6dbDrC4fkWWQ |
| $.assets.USDT.mode | string | WIND\_DOWN |
| $.assets.USDT.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDG.mint | string | 2u1tszSeqZ3qBWF3uNGPFc8TzMk2tdiwknnRMWGWjGWH |
| $.assets.USDG.asset\_config | string | 6tocYVTaHuNp1FmKuMHynyCtaEj2kF4kzEQUXgu3QuDm |
| $.assets.USDG.mode | string | WIND\_DOWN |
| $.assets.USDG.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.PYUSD.mint | string | 2b1kV6DkPAnxd5ixfnxCpjxmKwqjjaYmCZfHsFu24GXo |
| $.assets.PYUSD.asset\_config | string | AWb5qoz7hyaWqQk4Tj7yVyNZLGhW8RpXwG68wK7ePPPd |
| $.assets.PYUSD.mode | string | WIND\_DOWN |
| $.assets.PYUSD.max\_extension\_observation\_age\_slots | string | 0 |
| $.active\_collateral\_assets | number | 1 |
| $.max\_extension\_observation\_age\_slots | string | 0 |
| $.cross\_chain | string | DISABLED |
| $.reserve\_outflow\_posture | string | DISABLED\_CANARY |
| $.asset\_posture | string | CANARY\_ACTIVE |
| $.settlement\_activation | string | PERFORMED\_CANARY |
| $.authority\_handoff | string | COMPLETE |
| $.program\_upgrade\_authority\_handoff | string | COMPLETE\_LAST |
| $.production\_runtime\_readiness | string | EVIDENCED |


### Activation gate approval - .mainnet/activation-approval.json

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | activation-gate-approval |
| Source path | .mainnet/activation-approval.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-approval.json |
| Media type | application/json |
| Report detail | summary |
| Size | 2209 bytes |
| SHA-256 | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | ACTIVATION |
| $.approved | boolean | true |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.stage | string | ACTIVATION |
| $.approved | boolean | true |
| $.approved\_by | string | Joshua |
| $.approved\_at\_utc | string | 2026-07-28T02:32:54.168Z |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bindings | array | Array (11 items) |
| $.approver\_public\_key | string | Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8 |
| $.approval\_signature | string | 4rQYrR6eJh4bqbiLgt5TVZHpZfETQ8JKTqPzhWRrMMd8rYXGPoaMymBHm8yz2XzCMuHEU1kfo8xh5UYF8DdAuevb |


### Checksum sidecar - .mainnet/activation-approval.json.sha256

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/activation-approval.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-approval.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 100 bytes |
| SHA-256 | 5318adf5c0b9f72b2d3c08cfea476fdbf326fd3c7847bbbc6be037f3fcbc6fbd |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 9c21bbd0f1b493d461c4f16cc965931e99d22bed241a7c9edbde5b4876d5c0dc |
| $.referenced\_path | string | .mainnet/activation-approval.json |


### Checksum sidecar - .mainnet/activation-preflight-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/activation-preflight-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preflight-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 110 bytes |
| SHA-256 | a879c0dd54794a27d3ad26f1e275a0c09eb39f279ead1c0f2f072d4daeab1d63 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 32201e2a761f1b5b3364256b560049a426991e422d26af4e76e79c1114fa0786 |
| $.referenced\_path | string | .mainnet/activation-preflight-evidence.json |


### Checksum sidecar - .mainnet/activation-preparation-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/activation-preparation-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-preparation-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 112 bytes |
| SHA-256 | fd8c17b7ed2354a49f31bfa6de522b06335aa92d0bfee76728ee58085b439aa0 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 0adb71e4ab158014a4eb0544a82f10cb5a304453f1d9a0c68208a2280d7ed5d1 |
| $.referenced\_path | string | .mainnet/activation-preparation-evidence.json |


### Checksum sidecar - .mainnet/mainnet-activation-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | activation |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/mainnet-activation-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/mainnet-activation-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 108 bytes |
| SHA-256 | 722778e0f19f19215d818511fa2739a0e3d85658b9ecfeead4750d05221d3a4b |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| $.referenced\_path | string | .mainnet/mainnet-activation-evidence.json |


### Checksum sidecar - artifacts/formal-verification-evidence.sha256

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | checksum-sidecar |
| Source path | artifacts/formal-verification-evidence.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/assurance/formal-verification-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 110 bytes |
| SHA-256 | 05ad8e5dabb697b28a705070690c45d34703d605bcaa57deb1d78247970c4c59 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 718cc7fdb042b59867b8e9cf6eefad12ff18dac4ec4d6a7f56704aa9efb61a83 |
| $.referenced\_path | string | artifacts/formal-verification-evidence.json |


### Generated artifact digests - artifacts/generated-artifacts.sha256.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | generated-artifact-digests |
| Source path | artifacts/generated-artifacts.sha256.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/assurance/generated-artifacts.sha256.json |
| Media type | application/json |
| Report detail | summary |
| Size | 37734 bytes |
| SHA-256 | 4a581d887dbe2e64357fc0946c77c9e6ddf21ca15dbd775ccad55a5956f9d6d3 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.files | array | Array (204 items) |


### Checksum sidecar - artifacts/qed-readiness.sha256

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | checksum-sidecar |
| Source path | artifacts/qed-readiness.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/assurance/qed-readiness.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 95 bytes |
| SHA-256 | 63d8a35569803a4b46e626ca46b94bad1b910e1f2538ba1b749eb713c4032c5e |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 0162e2f9bdb6217b9de030c4e79f3e5442c461ba6d6d85b037a735cd0d1d6232 |
| $.referenced\_path | string | artifacts/qed-readiness.json |


### Audit manifest - audits/MANIFEST.sha256

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-manifest |
| Source path | audits/MANIFEST.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/audit/MANIFEST.sha256 |
| Media type | text/plain |
| Report detail | summary |
| Size | 1891 bytes |
| SHA-256 | 4b2b9ff300856ee311b365d7f33ca1c7f2125ed012f360218f3194ff044acd76 |

#### Text contents

| Path | Type | Value |
|---|---|---|
| $ | string | 0c5ac9aacd65b761c4ef5a79381f470001ae5fa3b8145357fff6080c5b24d637  ACCRETION\_AUDIT.md<br>1d61979e19cf14a56b69a6e81b926a6b7aa8114e5463efe792d81819ae2e57ae  BEHAVIORAL\_CHANGES.md<br>62fc6117595e36e45a8d1cc9b0a68541496111f6d32e4b60f1610b0d025222be  POST\_AUDIT\_FINDINGS\_REMEDIATION\_PROVENANCE.md<br>21df57372d747d83526d3eaa16403da6e306fd6010b6f2ced49059114e5e5ee6  README.md<br>eb9a4977e2cf2f12f45e658a13281cc0f7b22b92c1ed2acb3ee1448eefedc21c  REMEDIATION\_LEDGER.json<br>38ee5630fe898ab9297e2e744be5dcee2c2fbe20848a3691fe9536e0b97877f0  accretion/COMMENTS.md<br>99afb7a7665abfd02abf03e6612fd3c3906651bdea7b6d92e66facbe8e5187a8  accretion/ISSUE\_INDEX.md<br>014e0e23370bd1fb0fed821166d666b599344fdfd22c693d65f6dfa1c850b35d  accretion/comments.json<br>ee465988a47717cba359b27bd118c4e41ac89f38fbc5a2d7b1f7ab9ecbe5ad82  accretion/issues.json<br>a5f419143df7a1427e434a27c8fe39a3053374672d2692b11ea3945b53ad9860  reviews/2026-07-16-main-vs-next-non-regression-review.md<br>99962bbb5179de2e6dbf684b4458ed6d6e01b8bda5b5b152940e3cb5b93d5f63  reviews/2026-07-16-state-growth-review.md<br>187eed38cc0e84fd1c6b61df4a9b3015fa0bb5f9a2f1965d0247e86e1e59a743  reviews/2026-07-17-audited-main-vs-prelaunch-comparison-review.md<br>[summary: 19 lines, 1891 characters, SHA-256 4b2b9ff300856ee311b365d7f33ca1c7f2125ed012f360218f3194ff044acd76] |


### Audit remediation ledger - audits/REMEDIATION\_LEDGER.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-remediation-ledger |
| Source path | audits/REMEDIATION\_LEDGER.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/audit/REMEDIATION\_LEDGER.json |
| Media type | application/json |
| Report detail | summary |
| Size | 84450 bytes |
| SHA-256 | eb9a4977e2cf2f12f45e658a13281cc0f7b22b92c1ed2acb3ee1448eefedc21c |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.audit\_repository | string | accretion-xyz/2026-solomon-dao-chancery-audit-A26SOL1 |
| $.summary | object | Object (6 fields) |
| $.issues | array | Array (73 items) |
| $.post\_audit\_findings | array | Array (2 items) |


### Checksum sidecar - .mainnet/authority-ceremony-progress.json.sha256

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/authority-ceremony-progress.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/authority-ceremony-progress.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 108 bytes |
| SHA-256 | 23284993baf311e1d854ce0438945e1ee20d5bbeb2d9fbf8921e90fa209da0f2 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 315f6d675b6b1b10639c7cfd132fe269f45f0a276163439e64b09c63d7479a91 |
| $.referenced\_path | string | .mainnet/authority-ceremony-progress.json |


### Checksum sidecar - .mainnet/authority-ceremony.json.sha256

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/authority-ceremony.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/authority-ceremony.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 99 bytes |
| SHA-256 | 268a1cef7216e43516a44b7134a25ed41af5acea0212743dcd9eade4223e21eb |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 3d5b40b43cfef9415446fc9e28d5106f57a769aeecedfa1b400b061a578e7cbb |
| $.referenced\_path | string | .mainnet/authority-ceremony.json |


### Authority handoff approval - .mainnet/authority-handoff-approval.json

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | authority-handoff-approval |
| Source path | .mainnet/authority-handoff-approval.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/authority-handoff-approval.json |
| Media type | application/json |
| Report detail | full |
| Size | 1923 bytes |
| SHA-256 | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.approved | boolean | true |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.approved | boolean | true |
| $.approved\_by | string | Joshua |
| $.approved\_at\_utc | string | 2026-08-05T13:40:38.129Z |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.bootstrap\_plan\_file\_sha256 | string | cbed1f6326439d520c90e12324febd654be587d200a0ce77a78d170057f80261 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_plan\_file\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.activation\_evidence\_sha256 | string | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.sbf\_manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.release\_test\_receipt\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.control\_proof\_nonce | string | 573af5f6de10df7270e6c4e80a198ea80db102da197d2ca93978ec1d30412132 |
| $.final\_authorities.governance | string | 5XW6L6Qde5ppeB82rZ9aUW1DqyXh3bknmz5WEc15jWq9 |
| $.final\_authorities.operations | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.final\_authorities.emergency | string | 32W3GbcTPb8J1mhrqrZrUETQkKv5FeigZpAmcoitNxkk |
| $.final\_authorities.enforcement | string | 8aV9vKcUZHzcqHMmSN8HtYkWPviariX7YyfxSRzF5Q3K |
| $.final\_authorities.insurance\_admin | string | AHSG9gmossBk6Bm8heSXHxAJ6qJPeWUzwcv29Z5WQPb7 |
| $.final\_program\_upgrade\_authority | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.approver\_public\_key | string | Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8 |
| $.approval\_signature | string | 5qRHTT4KjHPioYCGPGr7Ps7sK7ZBTPiWo8LAgw4azHG71e3GUAqnpZr6BCWubymLVvQ7QtWZ9Sh6D53NgLDyGHKQ |


### Checksum sidecar - .mainnet/authority-handoff-approval.json.sha256

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/authority-handoff-approval.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/authority-handoff-approval.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 107 bytes |
| SHA-256 | 68223cc537bb433f2d911e40cc3ae899b79deb2c3cae7940d07c5c9be54faeb9 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |
| $.referenced\_path | string | .mainnet/authority-handoff-approval.json |


### Programdata control proof - .mainnet/program-upgrade-authority-control-proof.json

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | programdata-control-proof |
| Source path | .mainnet/program-upgrade-authority-control-proof.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/program-upgrade-authority-control-proof.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1837 bytes |
| SHA-256 | 2922f55a121128c5709fd1ccc1bc2a07dd90a0b5b1d41264ca836627d5af0012 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.kind | string | squads\_v4\_vault |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.sbf\_manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.release\_test\_receipt\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.final\_authority | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.challenge\_nonce | string | 573af5f6de10df7270e6c4e80a198ea80db102da197d2ca93978ec1d30412132 |
| $.issued\_at\_slot | string | 437598600 |
| $.expires\_at\_slot | string | 437599100 |
| $.squads\_program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_programdata\_address | string | Fy3YMJCvwbAXUgUM5b91ucUVA3jYzwWLHL3MwBqKsh8n |
| $.squads\_program\_elf\_sha256 | string | dec8d3e0fae58c7c8f2416e5f67c25e673f047afd6dd2bba4a47e0b29a01d34c |
| $.squads\_program\_upgrade\_authority | null | null |
| $.squads\_multisig\_address | string | 4hFbN3HSmz4vBVNsv3MP8DfaKJKjAunrfzaXmQ4x1pQP |
| $.squads\_multisig\_account\_sha256 | string | 70709ebddac345822a65d5fb7159c457b8aed52f35b02fb285f7f045fa8b61a3 |
| $.squads\_multisig\_observed\_at\_slot | string | 437598600 |
| $.squads\_policy\_sha256 | string | 5f9fbaafe5f0c83b75fa59ce920cda135aeebcfdbe5768031a5e0487dea123ed |
| $.squads\_vault\_role | string | program\_upgrade\_authority |
| $.squads\_vault\_index | number | 0 |
| $.squads\_vault\_address | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.squads\_threshold | number | 1 |
| $.squads\_time\_lock\_seconds | number | 0 |


### Checksum sidecar - .mainnet/program-upgrade-authority-control-proof.json.sha256

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/program-upgrade-authority-control-proof.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/program-upgrade-authority-control-proof.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 120 bytes |
| SHA-256 | 157d0d9fc776829f68b621cc49c937f67ebf12a5017207d729cf6b54c09e68cf |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 2922f55a121128c5709fd1ccc1bc2a07dd90a0b5b1d41264ca836627d5af0012 |
| $.referenced\_path | string | .mainnet/program-upgrade-authority-control-proof.json |


### Programdata authority evidence - .mainnet/program-upgrade-authority.json

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | programdata-authority-evidence |
| Source path | .mainnet/program-upgrade-authority.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/program-upgrade-authority.json |
| Media type | application/json |
| Report detail | full |
| Size | 3637 bytes |
| SHA-256 | ea43737e2892c3b82d4762d5e651bedc49a563db4fd8ffc3d36942202cfbf517 |

#### Transactions

| Action | Signature | Slot | Block time | Status | Program ID |
|---|---|---|---|---|---|
| ProgramData authority transfer | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ | 437599012 | 2026-08-06T14:18:59.790Z | Not separately recorded | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.transferred\_at\_utc | string | 2026-08-06T14:18:59.790Z |
| $.transferred\_at\_slot | string | 437599012 |
| $.transfer\_signature | string | 2dZLs9TxoioKrBeZz9efocp1CKko1xJQq7iJXvZWjWGLzPxKQxU5qF14Cs6Di74Hbb5mwxzLSwRPEANHfwrN5jcZ |
| $.transferred\_after\_authority\_ceremony | boolean | true |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programdata\_address | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.previous\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.final\_authority | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.fee\_payer | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.setup\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.sbf\_manifest\_sha256 | string | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |
| $.release\_test\_receipt\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.release\_control\_sha256 | string | 9aba5c247d617341aed0fbeaf4fef1fc98237805104380ca33e7a4bdf0f1ff1c |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.activation\_plan\_sha256 | string | 88f1c9101f6b062be719dbe4342b9272aae60d7643d49a372c4765cc130306d4 |
| $.activation\_evidence\_sha256 | string | 617f22971656047da3d3d974d79b511966e24f6257895ccc6c89e346f88a8a1f |
| $.authority\_handoff\_approval\_sha256 | string | 43dc1a91d8935a2c3cb82a0ccdc5fa938591041827d95a04aedd2e38721c1f41 |
| $.authority\_handoff\_approval\_file\_sha256 | string | 140308f4620df2c7656302478ad1d9c27da63d7a7e69885e12dcc93638e73337 |
| $.programdata\_handoff\_approval\_sha256 | string | fc8ab5a854ec12e7dc31a924f0d000c3acf25c0c945f83422070e1ea02bab60d |
| $.programdata\_handoff\_approval\_file\_sha256 | string | f3525a890bc71ee0d1cc81647f4287ea920df95a57dd1db19bb7b7ea29d837fd |
| $.governance\_last\_progress\_sha256 | string | 315f6d675b6b1b10639c7cfd132fe269f45f0a276163439e64b09c63d7479a91 |
| $.authority\_ceremony\_sha256 | string | 3d5b40b43cfef9415446fc9e28d5106f57a769aeecedfa1b400b061a578e7cbb |
| $.control\_proof\_sha256 | string | 2922f55a121128c5709fd1ccc1bc2a07dd90a0b5b1d41264ca836627d5af0012 |
| $.control\_proof\_nonce | string | 573af5f6de10df7270e6c4e80a198ea80db102da197d2ca93978ec1d30412132 |
| $.control\_proof\_issued\_at\_slot | string | 437598600 |
| $.control\_proof\_expires\_at\_slot | string | 437599100 |
| $.final\_state\_digest | string | f998dc9c3256029e4ec818df611026a22b42b1a6c38b49f3cbb6f7e30e7b2322 |
| $.final\_state\_account\_count | number | 25 |
| $.live\_elf\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.authority\_handoff | string | COMPLETE |
| $.program\_upgrade\_authority\_handoff | string | COMPLETE\_LAST |
| $.control\_proof\_kind | string | squads\_v4\_vault |
| $.squads\_program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_programdata\_address | string | Fy3YMJCvwbAXUgUM5b91ucUVA3jYzwWLHL3MwBqKsh8n |
| $.squads\_program\_elf\_sha256 | string | dec8d3e0fae58c7c8f2416e5f67c25e673f047afd6dd2bba4a47e0b29a01d34c |
| $.squads\_program\_upgrade\_authority | null | null |
| $.squads\_multisig\_address | string | 4hFbN3HSmz4vBVNsv3MP8DfaKJKjAunrfzaXmQ4x1pQP |
| $.squads\_multisig\_account\_sha256 | string | 70709ebddac345822a65d5fb7159c457b8aed52f35b02fb285f7f045fa8b61a3 |
| $.squads\_multisig\_observed\_at\_slot | string | 437598600 |
| $.squads\_policy\_sha256 | string | 5f9fbaafe5f0c83b75fa59ce920cda135aeebcfdbe5768031a5e0487dea123ed |
| $.squads\_vault\_role | string | program\_upgrade\_authority |
| $.squads\_vault\_index | number | 0 |
| $.squads\_vault\_address | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.squads\_threshold | number | 1 |
| $.squads\_time\_lock\_seconds | number | 0 |


### Checksum sidecar - .mainnet/program-upgrade-authority.json.sha256

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/program-upgrade-authority.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/program-upgrade-authority.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 106 bytes |
| SHA-256 | c48c590e7e5e8df3773bac5517d739ef6c6a7c0cf868474473b4af35f3ad3e8c |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | ea43737e2892c3b82d4762d5e651bedc49a563db4fd8ffc3d36942202cfbf517 |
| $.referenced\_path | string | .mainnet/program-upgrade-authority.json |


### Programdata handoff approval - .mainnet/programdata-handoff-approval.json

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | programdata-handoff-approval |
| Source path | .mainnet/programdata-handoff-approval.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/programdata-handoff-approval.json |
| Media type | application/json |
| Report detail | summary |
| Size | 4214 bytes |
| SHA-256 | f3525a890bc71ee0d1cc81647f4287ea920df95a57dd1db19bb7b7ea29d837fd |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | PROGRAMDATA\_HANDOFF |
| $.approved | boolean | true |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.stage | string | PROGRAMDATA\_HANDOFF |
| $.approved | boolean | true |
| $.approved\_by | string | Joshua |
| $.approved\_at\_utc | string | 2026-08-06T14:13:50.661Z |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bindings | array | Array (24 items) |
| $.approver\_public\_key | string | Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8 |
| $.approval\_signature | string | 4gxQJ7G6wpPeZDNchbwu9MJ9nswg76LGp81P52NCW5Y3gvyeSBzcRKT9CfY7oTsupT9gyAksv44zkJgAVp88Qf7r |


### Checksum sidecar - .mainnet/programdata-handoff-approval.json.sha256

| Field | Value |
|---|---|
| Stage | authority-handoff |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/programdata-handoff-approval.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/programdata-handoff-approval.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 109 bytes |
| SHA-256 | 865c5495c9afe032ebb68b8e0fbbbf3ca1527cf79b8a080aff87d7b397c6eb76 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | f3525a890bc71ee0d1cc81647f4287ea920df95a57dd1db19bb7b7ea29d837fd |
| $.referenced\_path | string | .mainnet/programdata-handoff-approval.json |


### Checksum sidecar - .mainnet/deployment-batch-plan.json.sha256

| Field | Value |
|---|---|
| Stage | batch-plan |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/deployment-batch-plan.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/deployment-batch-plan.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 102 bytes |
| SHA-256 | 0f37ef31d6aefb1fcdf92fa35c26fdefda7780de64ca33cc1f1aee107730e468 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 5eeeae7166683df7716cd84ae12f1826bba8689c2ba25747028cf8dc5fe5134e |
| $.referenced\_path | string | .mainnet/deployment-batch-plan.json |


### Checksum sidecar - .mainnet/bootstrap-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | bootstrap |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/bootstrap-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/bootstrap-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 99 bytes |
| SHA-256 | 5a6119724ef5316ac34720317aa4baad433c019a6a588c71e8d5979b450cf93c |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.referenced\_path | string | .mainnet/bootstrap-evidence.json |


### Checksum sidecar - .mainnet/pmp-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | bootstrap |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/pmp-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/pmp-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 93 bytes |
| SHA-256 | 293a3f9bc382bb6d7154a3b47ee0211c366e796855bec1fb6ed7260aedcb11a7 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | bf173fee1cd6ebd193fa82f2150b00be79a25926a336894526987fbdbf73cb94 |
| $.referenced\_path | string | .mainnet/pmp-evidence.json |


### Canary gate approval - .mainnet/canary-approval.json

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | canary-gate-approval |
| Source path | .mainnet/canary-approval.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-approval.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1905 bytes |
| SHA-256 | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | CANARY |
| $.approved | boolean | true |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.stage | string | CANARY |
| $.approved | boolean | true |
| $.approved\_by | string | Joshua |
| $.approved\_at\_utc | string | 2026-07-30T18:05:19.529Z |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bindings | array | Array (9 items) |
| $.approver\_public\_key | string | Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8 |
| $.approval\_signature | string | 2mta1DyrTLqNTDuLEvjhfrMEn3rU4CEYUMcTdw29s4eEk4ccqNmSCeMJZYSoHmbCoiCrAa3Cf9YcyMPdykCSGvqn |


### Checksum sidecar - .mainnet/canary-approval.json.sha256

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/canary-approval.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-approval.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 96 bytes |
| SHA-256 | 18ec5a44096726b0affa7263199f16535117131ef9bc0461e9ce81ab1b7afdf6 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 8a181a40b2ee136ce1fc6459e61f07bd15b798f3c9b8aa30d9ebcf8772aa1fd9 |
| $.referenced\_path | string | .mainnet/canary-approval.json |


### Checksum sidecar - .mainnet/canary-execution-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/canary-execution-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-execution-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 106 bytes |
| SHA-256 | 0879a96d3f740c660d4483050ed641c20fc409d99f56a2c1ae95f577a0a0f5b2 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 45e6d52185bbf62b70e7e9864304a48baa4b905283e4a8b1e21229603a822c49 |
| $.referenced\_path | string | .mainnet/canary-execution-evidence.json |


### Checksum sidecar - .mainnet/canary-independent-verification-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/canary-independent-verification-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-independent-verification-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 121 bytes |
| SHA-256 | fd5d7eccde3a36839d85f9451682f95dab299d6579b02e1ac351f1059aa9b049 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 2df826f575d321f809d4becfb3f75391faecd40c9a66642861136abd5ca546dc |
| $.referenced\_path | string | .mainnet/canary-independent-verification-evidence.json |


### Checksum sidecar - .mainnet/canary-transaction-journal.json.sha256

| Field | Value |
|---|---|
| Stage | canary |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/canary-transaction-journal.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/canary-transaction-journal.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 107 bytes |
| SHA-256 | 79ba599702eb820183ea63cbdd2bfd1fe678765fbeba75edb9878b4eb0d898e5 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 52a03ada2bfab05068496979b487c34bcd639bef685c12f17eecc9abfc43c276 |
| $.referenced\_path | string | .mainnet/canary-transaction-journal.json |


### Mainnet activation plan - .mainnet/activation-plan.json

| Field | Value |
|---|---|
| Stage | deployment-plan |
| Artifact type | mainnet-activation-plan |
| Source path | .mainnet/activation-plan.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-plan.json |
| Media type | application/json |
| Report detail | full |
| Size | 5919 bytes |
| SHA-256 | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.bootstrap\_evidence\_sha256 | string | 2f0a2454806b122eef0760f0b456cf0c8f67dbb8636a197ad8c9020dcf25a278 |
| $.operations\_readiness.monitoring\_and\_reconciliation\_ready | boolean | true |
| $.operations\_readiness.operations\_owner | string | SoleTech |
| $.operations\_readiness.incident\_runbook | string | docs/policy/04\_PAUSE\_AND\_INCIDENT\_RESPONSE.md |
| $.canary.maximum\_active\_collateral\_assets | number | 1 |
| $.canary.reserve\_outflow\_enabled | boolean | false |
| $.canary.compute\_unit\_limit | number | 400000 |
| $.canary.compute\_unit\_price\_micro\_lamports | string | 0 |
| $.canary.lookup\_table\_manifest\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.fee\_policies | array | [] |
| $.limit\_policies[0].id | string | 2222222222222222222222222222222222222222222222222222222222222222 |
| $.limit\_policies[0].scope\_kind | number | 2 |
| $.limit\_policies[0].scope\_key | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.limit\_policies[0].per\_transaction\_maximum | string | 100000000 |
| $.limit\_policies[0].per\_hour\_maximum | string | 200000000 |
| $.limit\_policies[0].per\_day\_maximum | string | 200000000 |
| $.limit\_policies[0].per\_seven\_day\_maximum | string | 200000000 |
| $.limit\_policies[0].per\_thirty\_day\_maximum | string | 200000000 |
| $.limit\_policies[0].maximum\_actions\_per\_hour | number | 2 |
| $.limit\_policies[0].maximum\_actions\_per\_day | number | 2 |
| $.limit\_policies[1].id | string | 3333333333333333333333333333333333333333333333333333333333333333 |
| $.limit\_policies[1].scope\_kind | number | 1 |
| $.limit\_policies[1].scope\_key | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.limit\_policies[1].per\_transaction\_maximum | string | 100000000 |
| $.limit\_policies[1].per\_hour\_maximum | string | 0 |
| $.limit\_policies[1].per\_day\_maximum | string | 200000000 |
| $.limit\_policies[1].per\_seven\_day\_maximum | string | 0 |
| $.limit\_policies[1].per\_thirty\_day\_maximum | string | 0 |
| $.limit\_policies[1].maximum\_actions\_per\_hour | number | 0 |
| $.limit\_policies[1].maximum\_actions\_per\_day | number | 0 |
| $.limit\_policies[2].id | string | 4444444444444444444444444444444444444444444444444444444444444444 |
| $.limit\_policies[2].scope\_kind | number | 1 |
| $.limit\_policies[2].scope\_key | string | EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v |
| $.limit\_policies[2].per\_transaction\_maximum | string | 100000000 |
| $.limit\_policies[2].per\_hour\_maximum | string | 0 |
| $.limit\_policies[2].per\_day\_maximum | string | 200000000 |
| $.limit\_policies[2].per\_seven\_day\_maximum | string | 0 |
| $.limit\_policies[2].per\_thirty\_day\_maximum | string | 0 |
| $.limit\_policies[2].maximum\_actions\_per\_hour | number | 0 |
| $.limit\_policies[2].maximum\_actions\_per\_day | number | 0 |
| $.limit\_policies[3].id | string | 5555555555555555555555555555555555555555555555555555555555555555 |
| $.limit\_policies[3].scope\_kind | number | 12 |
| $.limit\_policies[3].scope\_key | string | 11111111111111111111111111111111 |
| $.limit\_policies[3].per\_transaction\_maximum | string | 100000000 |
| $.limit\_policies[3].per\_hour\_maximum | string | 0 |
| $.limit\_policies[3].per\_day\_maximum | string | 200000000 |
| $.limit\_policies[3].per\_seven\_day\_maximum | string | 0 |
| $.limit\_policies[3].per\_thirty\_day\_maximum | string | 0 |
| $.limit\_policies[3].maximum\_actions\_per\_hour | number | 0 |
| $.limit\_policies[3].maximum\_actions\_per\_day | number | 0 |
| $.limit\_policies[4].id | string | 6666666666666666666666666666666666666666666666666666666666666666 |
| $.limit\_policies[4].scope\_kind | number | 3 |
| $.limit\_policies[4].scope\_key | string | FduzMqoKYVMNhjVhRSBkUbmjewub5PgCtX3SiUFgb9hg |
| $.limit\_policies[4].per\_transaction\_maximum | string | 100000000 |
| $.limit\_policies[4].per\_hour\_maximum | string | 0 |
| $.limit\_policies[4].per\_day\_maximum | string | 200000000 |
| $.limit\_policies[4].per\_seven\_day\_maximum | string | 0 |
| $.limit\_policies[4].per\_thirty\_day\_maximum | string | 0 |
| $.limit\_policies[4].maximum\_actions\_per\_hour | number | 0 |
| $.limit\_policies[4].maximum\_actions\_per\_day | number | 0 |
| $.settlement\_policies | array | [] |
| $.pathway\_policies[0].id | string | 8888888888888888888888888888888888888888888888888888888888888888 |
| $.pathway\_policies[0].pathway\_kind | number | 0 |
| $.pathway\_policies[0].asset\_symbol | string | USDC |
| $.pathway\_policies[0].designated\_executor | string | 11111111111111111111111111111111 |
| $.pathway\_policies[0].reserve\_compartment\_policy\_id | string | 0000000000000000000000000000000000000000000000000000000000000000 |
| $.pathway\_policies[0].limit\_policy\_id | string | 2222222222222222222222222222222222222222222222222222222222222222 |
| $.pathway\_policies[0].evidence\_policy\_id | string | 0000000000000000000000000000000000000000000000000000000000000000 |
| $.pathway\_policies[0].fee\_policy\_id | string | 0000000000000000000000000000000000000000000000000000000000000000 |
| $.pathway\_policies[0].insurance\_policy\_id | string | 0000000000000000000000000000000000000000000000000000000000000000 |
| $.pathway\_policies[0].asset\_mint\_limit\_policy\_id | string | 3333333333333333333333333333333333333333333333333333333333333333 |
| $.pathway\_policies[0].asset\_redeem\_limit\_policy\_id | string | 4444444444444444444444444444444444444444444444444444444444444444 |
| $.pathway\_policies[0].counterparty\_limit\_policy\_id | string | 5555555555555555555555555555555555555555555555555555555555555555 |
| $.pathway\_policies[0].executor\_limit\_policy\_id | string | 0000000000000000000000000000000000000000000000000000000000000000 |
| $.reserve\_destinations[0].asset\_symbol | string | USDC |
| $.reserve\_destinations[0].destination\_token\_account | string | EArZ81SN2ph8FKL4X8KUS95DGHUCZsupMWZtFX1NySeq |
| $.reserve\_destinations[0].destination\_owner | string | 9TY8Wy4SMfrisMUfPK27sA4JysCdAYuNb7KAT45dCvMv |
| $.reserve\_destinations[0].squads\_v4\_vault\_role | string | treasury |
| $.reserve\_destinations[0].destination\_flags | string | 1 |
| $.reserve\_destinations[0].withdrawal\_limit\_policy\_id | string | 6666666666666666666666666666666666666666666666666666666666666666 |
| $.reserve\_destinations[0].proposer\_nonce | string | 1001 |
| $.permissions[0].subject | string | 4dppPdVdjVyoi4KrAvSeARDdPchWjW8cHJzCkxhkkuCP |
| $.permissions[0].scope\_kind | number | 2 |
| $.permissions[0].scope\_key | string | FHWr3KfK6njR2ctYSuTFjxYWipt2BMuLxyse2N8f66Ej |
| $.permissions[0].role\_mask | string | 3 |
| $.permissions[0].permission\_flags | string | 0 |
| $.permissions[0].expiry\_unix\_timestamp | string | 1792970677 |
| $.permissions[0].proposer\_nonce | string | 1002 |
| $.asset\_modes.USDv.mode | string | WIND\_DOWN |
| $.asset\_modes.USDv.proposer\_nonce | string | 1100 |
| $.asset\_modes.USDC.mode | string | ACTIVE |
| $.asset\_modes.USDC.proposer\_nonce | string | 1101 |
| $.asset\_modes.USDT.mode | string | WIND\_DOWN |
| $.asset\_modes.USDT.proposer\_nonce | string | 1102 |
| $.asset\_modes.USDG.mode | string | WIND\_DOWN |
| $.asset\_modes.USDG.proposer\_nonce | string | 1103 |
| $.asset\_modes.PYUSD.mode | string | WIND\_DOWN |
| $.asset\_modes.PYUSD.proposer\_nonce | string | 1104 |


### Checksum sidecar - .mainnet/activation-plan.json.sha256

| Field | Value |
|---|---|
| Stage | deployment-plan |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/activation-plan.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/activation-plan.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 96 bytes |
| SHA-256 | 61f12157a2a183a70cc66f6728abccc248a927cf3df587eeaf46b5b9390034ca |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 0aa1aba5a47411046572afbce203afc1cadec6ee63129a3b447bd993756b68f0 |
| $.referenced\_path | string | .mainnet/activation-plan.json |


### Inert binary deployment approval - .mainnet/inert-binary-deployment-approval.json

| Field | Value |
|---|---|
| Stage | deployment-plan |
| Artifact type | inert-binary-deployment-approval |
| Source path | .mainnet/inert-binary-deployment-approval.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/inert-binary-deployment-approval.json |
| Media type | application/json |
| Report detail | summary |
| Size | 5651 bytes |
| SHA-256 | b9e81a8d0bc93e2f5af9b4c83cbc7779cabc988c1f068eaab2685cd3770e83a3 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.stage | string | INERT\_BINARY\_DEPLOYMENT |
| $.approved | boolean | true |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.stage | string | INERT\_BINARY\_DEPLOYMENT |
| $.approved | boolean | true |
| $.approved\_by | string | Joshua |
| $.approved\_at\_utc | string | 2026-07-30T17:20:56.712Z |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bindings | array | Array (35 items) |
| $.approver\_public\_key | string | Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8 |
| $.approval\_signature | string | 3eh4y79SJb9usqg7wGvVfoGhCoM11ftJ5EekRSBvU5JUwhR83zT327JkUL7LcNr7qXfwwcbMtGxsfBYXrS6uk9PQ |


### Checksum sidecar - .mainnet/inert-binary-deployment-approval.json.sha256

| Field | Value |
|---|---|
| Stage | deployment-plan |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/inert-binary-deployment-approval.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/inert-binary-deployment-approval.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 113 bytes |
| SHA-256 | 89e460320b05ccab6f57979cd6b8bd79ab347ee268e6f691737293d89bb7286a |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | b9e81a8d0bc93e2f5af9b4c83cbc7779cabc988c1f068eaab2685cd3770e83a3 |
| $.referenced\_path | string | .mainnet/inert-binary-deployment-approval.json |


### Mainnet bootstrap plan - .mainnet/plan.json

| Field | Value |
|---|---|
| Stage | deployment-plan |
| Artifact type | mainnet-bootstrap-plan |
| Source path | .mainnet/plan.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/bootstrap-plan.json |
| Media type | application/json |
| Report detail | full |
| Size | 14083 bytes |
| SHA-256 | cbed1f6326439d520c90e12324febd654be587d200a0ce77a78d170057f80261 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 3 |
| $.approvals.ceremony\_approver\_public\_key | string | Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8 |
| $.authority\_timelock\_slots | string | 9000 |
| $.minimum\_balances\_lamports.fee\_payer | string | 5000000000 |
| $.minimum\_balances\_lamports.setup\_authority | string | 5000000000 |
| $.minimum\_balances\_lamports.upgrade\_authority | string | 5000000000 |
| $.program\_upgrade\_authority.final\_address | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.program\_upgrade\_authority.control\_proof\_kind | string | squads\_v4\_vault |
| $.program\_upgrade\_authority.control\_proof\_nonce | string | 573af5f6de10df7270e6c4e80a198ea80db102da197d2ca93978ec1d30412132 |
| $.program\_upgrade\_authority.control\_proof\_max\_age\_slots | string | 500 |
| $.program\_upgrade\_authority.squads\_v4\_multisig | string | program\_upgrade\_authority\_multisig |
| $.program\_upgrade\_authority.squads\_v4\_vault\_role | string | program\_upgrade\_authority |
| $.authorities.governance.address | string | 5XW6L6Qde5ppeB82rZ9aUW1DqyXh3bknmz5WEc15jWq9 |
| $.authorities.governance.execution | string | squads\_v4 |
| $.authorities.governance.squads\_v4\_multisig | string | governance\_multisig |
| $.authorities.governance.squads\_v4\_vault\_role | string | governance |
| $.authorities.operations.address | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.authorities.operations.execution | string | squads\_v4 |
| $.authorities.operations.squads\_v4\_multisig | string | operations\_multisig |
| $.authorities.operations.squads\_v4\_vault\_role | string | operations |
| $.authorities.emergency.address | string | 32W3GbcTPb8J1mhrqrZrUETQkKv5FeigZpAmcoitNxkk |
| $.authorities.emergency.execution | string | squads\_v4 |
| $.authorities.emergency.squads\_v4\_multisig | string | emergency\_multisig |
| $.authorities.emergency.squads\_v4\_vault\_role | string | emergency |
| $.authorities.enforcement.address | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.authorities.enforcement.execution | string | external |
| $.authorities.insurance\_admin.address | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.authorities.insurance\_admin.execution | string | external |
| $.assets.USDv.mode | string | WIND\_DOWN |
| $.assets.USDv.deposit\_rate\_e9 | string | 1000000000 |
| $.assets.USDv.redeem\_rate\_e9 | string | 1000000000 |
| $.assets.USDv.minimum\_deposit\_amount | string | 1 |
| $.assets.USDv.minimum\_redeem\_amount | string | 1 |
| $.assets.USDv.maximum\_single\_settlement\_amount | string | 1000000000 |
| $.assets.USDv.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDC.mode | string | WIND\_DOWN |
| $.assets.USDC.deposit\_rate\_e9 | string | 1000000000 |
| $.assets.USDC.redeem\_rate\_e9 | string | 1000000000 |
| $.assets.USDC.minimum\_deposit\_amount | string | 1000000 |
| $.assets.USDC.minimum\_redeem\_amount | string | 1000000 |
| $.assets.USDC.maximum\_single\_settlement\_amount | string | 100000000 |
| $.assets.USDC.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDT.mode | string | WIND\_DOWN |
| $.assets.USDT.deposit\_rate\_e9 | string | 1000000000 |
| $.assets.USDT.redeem\_rate\_e9 | string | 1000000000 |
| $.assets.USDT.minimum\_deposit\_amount | string | 1 |
| $.assets.USDT.minimum\_redeem\_amount | string | 1 |
| $.assets.USDT.maximum\_single\_settlement\_amount | string | 1000000000 |
| $.assets.USDT.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.USDG.mode | string | WIND\_DOWN |
| $.assets.USDG.deposit\_rate\_e9 | string | 1000000000 |
| $.assets.USDG.redeem\_rate\_e9 | string | 1000000000 |
| $.assets.USDG.minimum\_deposit\_amount | string | 1 |
| $.assets.USDG.minimum\_redeem\_amount | string | 1 |
| $.assets.USDG.maximum\_single\_settlement\_amount | string | 1000000000 |
| $.assets.USDG.max\_extension\_observation\_age\_slots | string | 0 |
| $.assets.PYUSD.mode | string | WIND\_DOWN |
| $.assets.PYUSD.deposit\_rate\_e9 | string | 1000000000 |
| $.assets.PYUSD.redeem\_rate\_e9 | string | 1000000000 |
| $.assets.PYUSD.minimum\_deposit\_amount | string | 1 |
| $.assets.PYUSD.minimum\_redeem\_amount | string | 1 |
| $.assets.PYUSD.maximum\_single\_settlement\_amount | string | 1000000000 |
| $.assets.PYUSD.max\_extension\_observation\_age\_slots | string | 0 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_programdata\_address | string | Fy3YMJCvwbAXUgUM5b91ucUVA3jYzwWLHL3MwBqKsh8n |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_program\_elf\_sha256 | string | dec8d3e0fae58c7c8f2416e5f67c25e673f047afd6dd2bba4a47e0b29a01d34c |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_program\_upgrade\_authority | null | null |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.create\_key | string | 9mVEAabdLZGrBzC2aVjkXACCNNbvvjXfd25wC2WJFTBN |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.multisig\_address | string | 4hFbN3HSmz4vBVNsv3MP8DfaKJKjAunrfzaXmQ4x1pQP |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_config\_authority | null | null |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_threshold | number | 1 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_time\_lock\_seconds | number | 0 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_rent\_collector | null | null |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[0].address | string | fRgqXXau61TWGgBt7WVUApQMb5esr4oK7gE8AKU33Gh |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[0].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[1].address | string | 26REBSa5fABdQDuykKcnhEUeNA3RW6wQEJNZUcJ85XH5 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[1].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[2].address | string | 8S3KdxXtS8dEXw9N2QRWh9DxwzDfvQJeKoW8EKmKNU5x |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[2].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[3].address | string | BCNsaGbVu4KdwWu2uS59628Un8uFWv9KG15JFkqYQtLT |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[3].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[4].address | string | FNbVw5r57YPfno86ibG9FTuN69BhYQaQraMKX8NRQAA6 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[4].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[5].address | string | FQ8xCsn2EPQcqJPLTLKRqvGMtcKCMq8VcEmvCMJL3Esi |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[5].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[6].address | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[6].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[7].address | string | HbRWmF7BnujptKRTuokXDeBJBqLpXoLdU8RHKRwH5aV6 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.expected\_members[7].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.local\_member\_keypairs | array | [] |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.vaults.program\_upgrade\_authority.vault\_index | number | 0 |
| $.squads\_v4\_multisigs.program\_upgrade\_authority\_multisig.vaults.program\_upgrade\_authority.vault\_address | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.squads\_v4\_multisigs.governance\_multisig.program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_programdata\_address | string | Fy3YMJCvwbAXUgUM5b91ucUVA3jYzwWLHL3MwBqKsh8n |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_program\_elf\_sha256 | string | dec8d3e0fae58c7c8f2416e5f67c25e673f047afd6dd2bba4a47e0b29a01d34c |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_program\_upgrade\_authority | null | null |
| $.squads\_v4\_multisigs.governance\_multisig.create\_key | string | H2JyQwPGNTa3rrRc1fmosbUhUB2aJFKxyJnLYAjHtKHK |
| $.squads\_v4\_multisigs.governance\_multisig.multisig\_address | string | 69EGL7EnwL5gGCGsf1m4Rp5tzi6dm5TmfCL32WgjRWzD |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_config\_authority | null | null |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_threshold | number | 1 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_time\_lock\_seconds | number | 0 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_rent\_collector | null | null |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[0].address | string | 31xw6kMLo84QqKzYE6qJ9rovjG3skZMapm9aJuPEEwrX |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[0].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[1].address | string | 5pvfpKqmSR9hVWiTpVSwfB495ct517t94vxMWbxmbDwG |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[1].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[2].address | string | 8wJSxrrYiopBhkXsPRWsd8XJLubrnu16pJMLdk3Ku9te |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[2].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[3].address | string | CXwh6uRuAMLiaxWMFivpXZ9HVz2RPAnmgq8JPEgabZgm |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[3].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[4].address | string | DoEkTaqmHLxaDvMgVqyRSK2bxa6VDi8JwsJca4WrJKJh |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[4].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[5].address | string | FyeBXzZWkeM9j9sy2jHiJf4yXDEbcVZQvdJN7boSRkHs |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[5].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[6].address | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.squads\_v4\_multisigs.governance\_multisig.expected\_members[6].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.governance\_multisig.local\_member\_keypairs | array | [] |
| $.squads\_v4\_multisigs.governance\_multisig.vaults.governance.vault\_index | number | 0 |
| $.squads\_v4\_multisigs.governance\_multisig.vaults.governance.vault\_address | string | 5XW6L6Qde5ppeB82rZ9aUW1DqyXh3bknmz5WEc15jWq9 |
| $.squads\_v4\_multisigs.operations\_multisig.program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_programdata\_address | string | Fy3YMJCvwbAXUgUM5b91ucUVA3jYzwWLHL3MwBqKsh8n |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_program\_elf\_sha256 | string | dec8d3e0fae58c7c8f2416e5f67c25e673f047afd6dd2bba4a47e0b29a01d34c |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_program\_upgrade\_authority | null | null |
| $.squads\_v4\_multisigs.operations\_multisig.create\_key | string | 2k1Ev4toQmDBfXLLuTkBovtZdu56pABvhobfhim3D6KY |
| $.squads\_v4\_multisigs.operations\_multisig.multisig\_address | string | 5xhpNfxUtFYDn4A4d1FhcCWP8E52JQJf9iwCmip78axG |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_config\_authority | null | null |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_threshold | number | 1 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_time\_lock\_seconds | number | 0 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_rent\_collector | null | null |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[0].address | string | 2DEL2SLWWdyVAZXvGwdvQeANyMp3Humyn962WTdQwzZP |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[0].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[1].address | string | 2DVGCSsrFe6AvW3zH31wg25dcaXXkYd6YtXu9JGYTWaN |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[1].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[2].address | string | 3SvW4UUBeMwoBg36PYzWGEXyFBY5dwEUPCCSGd8CqdFL |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[2].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[3].address | string | 6qWjgcqm48GJLYNpYKj1YUQ7VNtmxeHVFnscPkeM4Ywe |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[3].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[4].address | string | Bvu884kQKGENsmjrKaPFV3tGnwmQqEGcFbyq9konmRfh |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[4].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[5].address | string | DVuqUqBQfKELjDFhRZfFAuMzhN5QgzjPafANnyDjXZ9u |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[5].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[6].address | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.squads\_v4\_multisigs.operations\_multisig.expected\_members[6].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.operations\_multisig.local\_member\_keypairs | array | [] |
| $.squads\_v4\_multisigs.operations\_multisig.vaults.operations.vault\_index | number | 0 |
| $.squads\_v4\_multisigs.operations\_multisig.vaults.operations.vault\_address | string | AyAL6ujt1v2mJSQuUptvTDC3UySecqBMoY7Z1D1bXZhV |
| $.squads\_v4\_multisigs.emergency\_multisig.program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_programdata\_address | string | Fy3YMJCvwbAXUgUM5b91ucUVA3jYzwWLHL3MwBqKsh8n |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_program\_elf\_sha256 | string | dec8d3e0fae58c7c8f2416e5f67c25e673f047afd6dd2bba4a47e0b29a01d34c |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_program\_upgrade\_authority | null | null |
| $.squads\_v4\_multisigs.emergency\_multisig.create\_key | string | GjFPtuskn9vcdpioKzgPpsbfbQoyTCBMpm1GJjaMZ3yk |
| $.squads\_v4\_multisigs.emergency\_multisig.multisig\_address | string | uRd4UGLznc2YW2N6bVvVxwaRCCKwEfuG2VuokRfajNQ |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_config\_authority | null | null |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_threshold | number | 1 |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_time\_lock\_seconds | number | 0 |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_rent\_collector | null | null |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[0].address | string | BFD2TNc5Gm52r9mYqwM4yUh8SDpuJEztt4ukZRmk3tF |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[0].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[1].address | string | 4zkMC5QnUXVmThg1a5B6Pap33jmZ998Q5GpAMXuTnPmq |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[1].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[2].address | string | AdHpneX1f8ANdTriSb9HjqR87fKPeVnr6aSSaef88dWN |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[2].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[3].address | string | G5XJQfWCFs7TjfkjFbPuzLLEoNNc3FVgaaxjVTQSj4xU |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[3].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[4].address | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.squads\_v4\_multisigs.emergency\_multisig.expected\_members[4].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.emergency\_multisig.local\_member\_keypairs | array | [] |
| $.squads\_v4\_multisigs.emergency\_multisig.vaults.emergency.vault\_index | number | 0 |
| $.squads\_v4\_multisigs.emergency\_multisig.vaults.emergency.vault\_address | string | 32W3GbcTPb8J1mhrqrZrUETQkKv5FeigZpAmcoitNxkk |
| $.squads\_v4\_multisigs.treasury\_multisig.program\_id | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_programdata\_address | string | Fy3YMJCvwbAXUgUM5b91ucUVA3jYzwWLHL3MwBqKsh8n |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_program\_elf\_sha256 | string | dec8d3e0fae58c7c8f2416e5f67c25e673f047afd6dd2bba4a47e0b29a01d34c |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_program\_upgrade\_authority | null | null |
| $.squads\_v4\_multisigs.treasury\_multisig.create\_key | string | HQsemomrP5b3gJPXcwV8s6Tk6W7e16KcS3MoTyzdX3fz |
| $.squads\_v4\_multisigs.treasury\_multisig.multisig\_address | string | AqSWejgnsyE7N32TKiaVgtqiBMxRQP5vm5bCDkejaePQ |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_config\_authority | null | null |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_threshold | number | 1 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_time\_lock\_seconds | number | 0 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_rent\_collector | null | null |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[0].address | string | k2TrVKBF77oHJgWiZTH9HV7bGh2aVG2NX9nf5qCmDzb |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[0].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[1].address | string | 31xw6kMLo84QqKzYE6qJ9rovjG3skZMapm9aJuPEEwrX |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[1].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[2].address | string | 4jKsxL8QJHytaLE1dqzuvkBwZFqnXomEywtAEXcEaiCk |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[2].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[3].address | string | 8mr5vMDYN84vduL9Ux5RPR33PJ6AL8wHE9apgAYrzGoR |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[3].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[4].address | string | A9JJ3eLuRJ8w7PBc6b8fb3AwwHqMn7FopoTKmSJ7UmjN |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[4].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[5].address | string | FdFveh8mNYrQXSTkFEDpThw2vRVLY1QMb2gnJedUtP9z |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[5].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[6].address | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.squads\_v4\_multisigs.treasury\_multisig.expected\_members[6].permissions\_mask | number | 7 |
| $.squads\_v4\_multisigs.treasury\_multisig.local\_member\_keypairs | array | [] |
| $.squads\_v4\_multisigs.treasury\_multisig.vaults.treasury.vault\_index | number | 0 |
| $.squads\_v4\_multisigs.treasury\_multisig.vaults.treasury.vault\_address | string | 9TY8Wy4SMfrisMUfPK27sA4JysCdAYuNb7KAT45dCvMv |


### Checksum sidecar - .mainnet/plan.json.sha256

| Field | Value |
|---|---|
| Stage | deployment-plan |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/plan.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/bootstrap-plan.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 85 bytes |
| SHA-256 | 7b88941f70c2630d906ae33aa5d4ae10ca5ab1597db2389270f4383dc3185a0a |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | cbed1f6326439d520c90e12324febd654be587d200a0ce77a78d170057f80261 |
| $.referenced\_path | string | .mainnet/plan.json |


### Deployment manifest - .mainnet/chancery-deployment.json

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | deployment-manifest |
| Source path | .mainnet/chancery-deployment.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/chancery-deployment.json |
| Media type | application/json |
| Report detail | full |
| Size | 3176 bytes |
| SHA-256 | 4c6b8b2d1f7c5c6639deedaa4a9fdf2beb7ea240707b9521575ceeb2702f6b84 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.phase | string | deployed |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schemaVersion | number | 1 |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.programId | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.rpcEndpoint | string | https://mainnet.helius-rpc.com/&lt;redacted&gt; |
| $.phase | string | deployed |
| $.initialized | boolean | false |
| $.initializedAt | string | 2026-07-28T02:22:48.279Z |
| $.initializedAtSlot | string | 435656818 |
| $.addresses.program | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.addresses.programdata | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.addresses.issuedTokenMint | string | USDvUSpnhCr9yBgj3UyVrD239HRUv4RsHwH2FxsWuMk |
| $.authorities.upgrade | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.authorities.feePayer | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.authorities.setup | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.chanceryConfig.version | number | 1 |
| $.chanceryConfig.statusFlags | string | 1 |
| $.chanceryConfig.eventSequenceNonce | string | 1 |
| $.chanceryConfig.eventAuthorityBump | number | 253 |
| $.updatedAt | string | 2026-07-30T17:23:24.303Z |
| $.deployedAt | string | 2026-07-30T17:23:24.289Z |
| $.loader | string | bpf-loader-upgradeable-v3 |
| $.artifact.path | string | /mnt/f/solomon-labs/labs-code/chancery/target/deploy/chancery.so |
| $.artifact.sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |
| $.artifact.releaseEvidencePath | string | /mnt/f/solomon-labs/labs-code/chancery/artifacts/release-evidence.json |
| $.artifact.releaseEvidenceSha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.program.programId | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.program.owner | string | BPFLoaderUpgradeab1e11111111111111111111111 |
| $.program.programdataAddress | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.program.authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.program.lastDeploySlot | number | 436193686 |
| $.program.dataLen | number | 1029072 |
| $.program.lamports | number | 7163545200 |
| $.programMetadata.evidencePath | string | /mnt/f/solomon-labs/labs-code/chancery/.mainnet/pmp-redeploy-evidence.json |
| $.programMetadata.evidenceSha256 | string | d047a4a5859225124e21fd95be83a492a638914ac4ebca3fde93dc02b6cd074c |
| $.programMetadata.records[0].seed | string | idl |
| $.programMetadata.records[0].sourcePath | string | /mnt/f/solomon-labs/labs-code/chancery/programs/chancery/idl/idl.json |
| $.programMetadata.records[0].sourceSha256 | string | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |
| $.programMetadata.records[0].fetchedPath | string | /mnt/f/solomon-labs/labs-code/chancery/.mainnet/pmp-idl-readback-idl.json |
| $.programMetadata.records[0].fetchedSha256 | string | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |
| $.programMetadata.records[0].canonicalContentSha256 | string | c51e52dabca154e531e2cb228bacecefe71ac59bba51053d31f50d533f94ca9a |
| $.programMetadata.records[1].seed | string | security |
| $.programMetadata.records[1].sourcePath | string | /mnt/f/solomon-labs/labs-code/chancery/artifacts/security.json |
| $.programMetadata.records[1].sourceSha256 | string | f62e6b1c1c833ff501653cfacf440bddbe05baaeafcdc623252bd7b3f8a5d457 |
| $.programMetadata.records[1].fetchedPath | string | /mnt/f/solomon-labs/labs-code/chancery/.mainnet/pmp-security-readback-security.json |
| $.programMetadata.records[1].fetchedSha256 | string | f62e6b1c1c833ff501653cfacf440bddbe05baaeafcdc623252bd7b3f8a5d457 |
| $.programMetadata.records[1].canonicalContentSha256 | string | f85f1a4413e9312dabef92875d80f0c2a35dbb4e0fc05dd7bcf3ec3b51897cc6 |
| $.programMetadata.writtenAndReadBackAt | string | 2026-07-30T17:23:24.301Z |
| $.operationalStatus | string | deployed; settlement not activated |


### Checksum sidecar - .mainnet/final-deployment-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/final-deployment-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/final-deployment-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 106 bytes |
| SHA-256 | 60430ee724c14ff4b174bca4d283e138ac1124e817994b4b56f2becb703dbafb |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 6fcccd19da2d763375152401f8b4d817558d567be3d64d64fc2448bfbe31891d |
| $.referenced\_path | string | .mainnet/final-deployment-evidence.json |


### Multisig finalization evidence - .mainnet/multisig-finalization-evidence.json

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | multisig-finalization-evidence |
| Source path | .mainnet/multisig-finalization-evidence.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/multisig-finalization-evidence.json |
| Media type | application/json |
| Report detail | full |
| Size | 3125 bytes |
| SHA-256 | 105f121b31c7ae5c1e4284611689dfb7d5e1e44ebaa3b3cb24e2f79417314558 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.bootstrap\_plan\_sha256 | string | d063dbd4a4d1a5529afcc77474037fa43937bf125515418760b8e40982914800 |
| $.ceremony\_deployer | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.ceremony\_deployer\_membership | string | REMOVED\_FROM\_ALL\_AUTHORITY\_MULTISIGS |
| $.authority\_consolidation\_sha256 | string | c8df774bbbe135adeff9693fed244327223b1c5fe29fc697954400ebb1dcdf89 |
| $.multisigs[0].role | string | program\_upgrade\_authority |
| $.multisigs[0].multisig\_address | string | 4hFbN3HSmz4vBVNsv3MP8DfaKJKjAunrfzaXmQ4x1pQP |
| $.multisigs[0].threshold | number | 3 |
| $.multisigs[0].vote\_capable\_members | number | 8 |
| $.multisigs[0].time\_lock\_seconds | number | 0 |
| $.multisigs[0].minimum\_threshold | number | 3 |
| $.multisigs[0].minimum\_vote\_capable\_members | number | 5 |
| $.multisigs[0].minimum\_time\_lock\_seconds | number | 86400 |
| $.multisigs[1].role | string | governance |
| $.multisigs[1].multisig\_address | string | 69EGL7EnwL5gGCGsf1m4Rp5tzi6dm5TmfCL32WgjRWzD |
| $.multisigs[1].threshold | number | 1 |
| $.multisigs[1].vote\_capable\_members | number | 7 |
| $.multisigs[1].time\_lock\_seconds | number | 0 |
| $.multisigs[1].minimum\_threshold | number | 3 |
| $.multisigs[1].minimum\_vote\_capable\_members | number | 5 |
| $.multisigs[1].minimum\_time\_lock\_seconds | number | 0 |
| $.multisigs[2].role | string | operations |
| $.multisigs[2].multisig\_address | string | 5xhpNfxUtFYDn4A4d1FhcCWP8E52JQJf9iwCmip78axG |
| $.multisigs[2].threshold | number | 1 |
| $.multisigs[2].vote\_capable\_members | number | 7 |
| $.multisigs[2].time\_lock\_seconds | number | 0 |
| $.multisigs[2].minimum\_threshold | number | 1 |
| $.multisigs[2].minimum\_vote\_capable\_members | number | 5 |
| $.multisigs[2].minimum\_time\_lock\_seconds | number | 0 |
| $.multisigs[3].role | string | emergency |
| $.multisigs[3].multisig\_address | string | uRd4UGLznc2YW2N6bVvVxwaRCCKwEfuG2VuokRfajNQ |
| $.multisigs[3].threshold | number | 1 |
| $.multisigs[3].vote\_capable\_members | number | 5 |
| $.multisigs[3].time\_lock\_seconds | number | 0 |
| $.multisigs[3].minimum\_threshold | number | 1 |
| $.multisigs[3].minimum\_vote\_capable\_members | number | 5 |
| $.multisigs[3].minimum\_time\_lock\_seconds | number | 0 |
| $.multisigs[4].role | string | treasury |
| $.multisigs[4].multisig\_address | string | AqSWejgnsyE7N32TKiaVgtqiBMxRQP5vm5bCDkejaePQ |
| $.multisigs[4].threshold | number | 1 |
| $.multisigs[4].vote\_capable\_members | number | 7 |
| $.multisigs[4].time\_lock\_seconds | number | 0 |
| $.multisigs[4].minimum\_threshold | number | 3 |
| $.multisigs[4].minimum\_vote\_capable\_members | number | 5 |
| $.multisigs[4].minimum\_time\_lock\_seconds | number | 0 |
| $.multisigs[5].role | string | consolidation:enforcement |
| $.multisigs[5].multisig\_address | string | E2RkC3FCXPGrDee2w2NuSmbNZ5TQqxPCrmjPhRJaoHXZ |
| $.multisigs[5].threshold | number | 1 |
| $.multisigs[5].vote\_capable\_members | number | 7 |
| $.multisigs[5].time\_lock\_seconds | number | 0 |
| $.multisigs[5].minimum\_threshold | number | 1 |
| $.multisigs[5].minimum\_vote\_capable\_members | number | 5 |
| $.multisigs[5].minimum\_time\_lock\_seconds | number | 0 |
| $.multisigs[6].role | string | consolidation:insurance\_admin |
| $.multisigs[6].multisig\_address | string | H8yk1vwT8Mg84X9cMNgUkz2BrVhuVoTPxAzTUGH8LBif |
| $.multisigs[6].threshold | number | 1 |
| $.multisigs[6].vote\_capable\_members | number | 7 |
| $.multisigs[6].time\_lock\_seconds | number | 0 |
| $.multisigs[6].minimum\_threshold | number | 1 |
| $.multisigs[6].minimum\_vote\_capable\_members | number | 5 |
| $.multisigs[6].minimum\_time\_lock\_seconds | number | 0 |


### Checksum sidecar - .mainnet/multisig-finalization-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/multisig-finalization-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/multisig-finalization-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 111 bytes |
| SHA-256 | 679ad72282f428c4723e9ad5993867e2bea21bafcba8c8ecc30a3b9e0bf62295 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 105f121b31c7ae5c1e4284611689dfb7d5e1e44ebaa3b3cb24e2f79417314558 |
| $.referenced\_path | string | .mainnet/multisig-finalization-evidence.json |


### Checksum sidecar - .mainnet/pmp-final-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/pmp-final-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/pmp-final-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 99 bytes |
| SHA-256 | 76753ef4b8261052bf005efc52b7252e109467dd04451d38cd1c2c664df37f89 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 90b36b28c5049cb433cf972f26915a0a31aac233100f783eae43f921f196db9e |
| $.referenced\_path | string | .mainnet/pmp-final-evidence.json |


### Ceremony lookup table manifest - .mainnet/ceremony-lookup-table.json

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | ceremony-lookup-table-manifest |
| Source path | .mainnet/ceremony-lookup-table.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/ceremony-lookup-table.json |
| Media type | application/json |
| Report detail | summary |
| Size | 7067 bytes |
| SHA-256 | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.runtime\_config\_sha256 | string | 4854e3c010eb47683e33af655327f9e6ab436dc67893ff2596ef12be1c424127 |
| $.activation\_plan\_intent\_sha256 | string | 151a2a349d4501cd81b5cfb767e9c7181cd4b3f0dfa59eaeec73439a229375da |
| $.journal\_sha256 | string | f96cdd6b5cda3e79db35cebd5e3627869bb74f50167080c06a076ee68b11ab28 |
| $.table\_address | string | 5axj81KGJp18dsEq4kH22B7MvkossN8GfHXUVKaeSFUq |
| $.creation\_authority | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.creation\_slot | string | 435655905 |
| $.frozen | boolean | true |
| $.addresses\_sha256 | string | 7d392dca08ea64ef9b926d1b0fffda07b1a078c2389dd958fdb2f8ae727161e3 |
| $.ordered\_addresses | array | Array (65 items) |
| $.account\_data\_sha256 | string | 494ec59ee6cbbb53173a5e0f29822af32b112af9cdcb03d465fc2108a60c396b |
| $.last\_extended\_slot | string | 435656107 |
| $.creation\_transaction | object | Object (3 fields) |
| $.extension\_transactions | array | Array (4 items) |
| $.freeze\_transaction | object | Object (3 fields) |


### Checksum sidecar - .mainnet/ceremony-lookup-table.json.journal.json.sha256

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/ceremony-lookup-table.json.journal.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/ceremony-lookup-table-journal.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 115 bytes |
| SHA-256 | 820a7061ae26cb064293eb50a7ebcca43aeb509b5b0c46e56f8b87888d6adec3 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | f96cdd6b5cda3e79db35cebd5e3627869bb74f50167080c06a076ee68b11ab28 |
| $.referenced\_path | string | .mainnet/ceremony-lookup-table.json.journal.json |


### Checksum sidecar - .mainnet/ceremony-lookup-table.json.sha256

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/ceremony-lookup-table.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/ceremony-lookup-table.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 102 bytes |
| SHA-256 | bb0ab67f6f8d671fa6d45ba5873ecd2a2e141ce660203db890d54cc5c3ceb48a |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | bcc9edd8fa3323b685a1b9acbc6ba5b6e36db9418497c7769a07dfdfb69ede48 |
| $.referenced\_path | string | .mainnet/ceremony-lookup-table.json |


### Checksum sidecar - .mainnet/inert-binary-deployment-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/inert-binary-deployment-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/inert-binary-deployment-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 113 bytes |
| SHA-256 | 6d195388c2b50b5959ce98365fda3a94499fecb5c151dffe10676471cbd6ede7 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 68a0ca969f2228582437f281b9d1073a9be989ab7a47f0b6538c1c0bb7bc78c0 |
| $.referenced\_path | string | .mainnet/inert-binary-deployment-evidence.json |


### Checksum sidecar - .mainnet/pmp-inert-deployment-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | inert-deployment |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/pmp-inert-deployment-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/pmp-inert-deployment-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 110 bytes |
| SHA-256 | 0034b6478cf92f7ca8fa254594f370af2193fbd1e6e527b4d1d19294991999f8 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 7a5d8ed930f86cfa5348def43f303ccde4fbef8bad1d06f0d9e6fcdf4874dc66 |
| $.referenced\_path | string | .mainnet/pmp-inert-deployment-evidence.json |


### Deployment batch preparation - .mainnet/deployment-batch-preparation.json

| Field | Value |
|---|---|
| Stage | preflight |
| Artifact type | deployment-batch-preparation |
| Source path | .mainnet/deployment-batch-preparation.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/deployment-batch-preparation.json |
| Media type | application/json |
| Report detail | full |
| Size | 1259 bytes |
| SHA-256 | d8bfcd5df9ef92779199f19b019b770b1a427651abf1cf7e8cbed46ece531121 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.network\_writes\_performed | boolean | false |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema | string | deployment-release-batch-preparation |
| $.schema\_version | number | 1 |
| $.prepared\_at\_utc | string | 2026-07-30T17:17:09.302Z |
| $.batch\_id | string | DEP-00001 |
| $.record\_id | string | DEP-00001 |
| $.batch\_kind | string | initial\_deployment |
| $.sequence | number | 1 |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.prepared\_batch\_directory | string | .mainnet/deployment-batches/.prepared/DEP-00001-chancery-mainnet-initial-deployment |
| $.record\_directory | string | .mainnet/deployment-batches/.prepared/DEP-00001-chancery-mainnet-initial-deployment/records/DEP-00001-chancery-mainnet-initial-deployment |
| $.plan\_path | string | .mainnet/deployment-batch-plan.json |
| $.plan\_sha256 | string | 16b6680b319d52ec41a216d0644f012643f33685359bbdd69e31cb4f0fb121bc |
| $.plan\_file\_sha256 | string | 5eeeae7166683df7716cd84ae12f1826bba8689c2ba25747028cf8dc5fe5134e |
| $.expected\_deployer\_public\_key | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.source\_release | string | v1.0.0 |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.release\_evidence\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.previous\_batch\_packet\_retained | boolean | false |
| $.network\_writes\_performed | boolean | false |


### Checksum sidecar - .mainnet/deployment-batch-preparation.json.sha256

| Field | Value |
|---|---|
| Stage | preflight |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/deployment-batch-preparation.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/deployment-batch-preparation.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 109 bytes |
| SHA-256 | ed7ce09a928b7ba433a526f1cbe9fb265437743c5f54371925bb89dfdea5b1ee |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | d8bfcd5df9ef92779199f19b019b770b1a427651abf1cf7e8cbed46ece531121 |
| $.referenced\_path | string | .mainnet/deployment-batch-preparation.json |


### Checksum sidecar - .mainnet/preflight-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | preflight |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/preflight-evidence.json.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/deployment/preflight-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 99 bytes |
| SHA-256 | c43352d7134472a5125a79e9cad39c45ba2f6bc45531c89e6a92abebb708dc5a |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 77d73dd5be79b0ae8683f0e0c2243b3fb2ee8b412f06c3369ad9671f3c040ae6 |
| $.referenced\_path | string | .mainnet/preflight-evidence.json |


### Source provenance - .release/source-provenance.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | source-provenance |
| Source path | .release/source-provenance.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/source-provenance.json |
| Media type | application/json |
| Report detail | full |
| Size | 279 bytes |
| SHA-256 | ec54c70bc0ebf2dc663111552d8f32684b9d1932a1b75aa10c7f4471cba07f24 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.source\_revision | string | 84a4669bca5e0071bab61e7fb3c7a3d8f84c2625 |
| $.source\_release | string | v1.0.0 |
| $.ci.provider | string | local |
| $.ci.run\_id | string | v1.0.0 |
| $.ci.run\_attempt | string | 1 |
| $.ci.workflow\_ref | string | local-release/mainnet |


### Release artifact attestation - artifacts/release-artifact-attestation.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | release-artifact-attestation |
| Source path | artifacts/release-artifact-attestation.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/release-artifact-attestation.json |
| Media type | application/json |
| Report detail | hash\_only |
| Size | 4930 bytes |
| SHA-256 | 7dde0a0212f226cf172e199fdf45f52008b7469cdde488cea5164e2ebb404b2d |

The exact bytes are retained and signed through the manifest root. The report policy does not text-decode this artifact.


### Checksum sidecar - artifacts/release-artifact-attestation.sha256

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | checksum-sidecar |
| Source path | artifacts/release-artifact-attestation.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/release-artifact-attestation.sha256 |
| Media type | text/plain |
| Report detail | full |
| Size | 110 bytes |
| SHA-256 | 602d84bbe492c9fe3aa0e869886e45cba6403303e7a6cee73a9c726ed6bb42de |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 7dde0a0212f226cf172e199fdf45f52008b7469cdde488cea5164e2ebb404b2d |
| $.referenced\_path | string | artifacts/release-artifact-attestation.json |


### Checksum sidecar - artifacts/release-evidence.sha256

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | checksum-sidecar |
| Source path | artifacts/release-evidence.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/release-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 98 bytes |
| SHA-256 | dd09672b16e6694be98a868a22beed96a6a7ad0668e5779944a2ccf08b1a643a |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 766e5d37025fa40b15869773e7716a90223b00b3732ca758827bb25a70ebb199 |
| $.referenced\_path | string | artifacts/release-evidence.json |


### Checksum sidecar - artifacts/release-test-receipt.sha256

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | checksum-sidecar |
| Source path | artifacts/release-test-receipt.sha256 |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/release-test-receipt.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 102 bytes |
| SHA-256 | 9400723ae77884652bcfa7b7195101c9c477b484a6ad34bc8a85fb6b189ae9fb |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | f81d5a87d7dc28eb5ec511796a9c49f036bc225c98edef8ca03ff1afb3fa9eef |
| $.referenced\_path | string | artifacts/release-test-receipt.json |


### Sbf artifact manifest - artifacts/sbf-artifact.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | sbf-artifact-manifest |
| Source path | artifacts/sbf-artifact.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/sbf-artifact.json |
| Media type | application/json |
| Report detail | full |
| Size | 742 bytes |
| SHA-256 | 2cc52d366f9bf8ea3ab13d9785fb30d4ef96663e10da960a8c95d500b422a1ae |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.program\_identity | string | mainnet |
| $.sbf\_target\_cluster | string | mainnet-beta |
| $.production\_release | boolean | true |
| $.embed\_metadata | boolean | true |
| $.source\_hash | string | fc4a1974891c89c0ec0ee7bf4a41556c0ad807cfcf830fcf788bf11612d3dfa1 |
| $.build\_profile\_path | string | config/builds/mainnet.json |
| $.build\_profile\_sha256 | string | 70d34e7595f84e2405b65b01f3528b5138db4309ee71908a7c2bc384b9dad9f3 |
| $.source\_provenance\_path | string | .release/source-provenance.json |
| $.source\_provenance\_sha256 | string | a196f1acd20ad08283966882028a91a633444e5c051efe0d649277c56eda6f5a |
| $.artifact\_path | string | target/deploy/chancery.so |
| $.artifact\_sha256 | string | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |


### Canonical program idl - programs/chancery/idl/idl.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | canonical-program-idl |
| Source path | programs/chancery/idl/idl.json |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/interface/idl.json |
| Media type | application/json |
| Report detail | summary |
| Size | 683698 bytes |
| SHA-256 | 7ac84ca1ef41d68d3b8b947c428cf3f0f0b4db89dad1023411fc71d06054daa0 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.address | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.metadata | object | Object (8 fields) |
| $.instructions | array | Array (70 items) |
| $.docs | array | Array (2 items) |
| $.accounts | array | Array (23 items) |
| $.events | array | Array (54 items) |
| $.errors | array | Array (222 items) |
| $.types | array | Array (78 items) |
| $.constants | array | Array (396 items) |


### Solana sbf elf - target/deploy/chancery.so

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | solana-sbf-elf |
| Source path | target/deploy/chancery.so |
| Retained path | records/DEP-00001-chancery-mainnet-initial-deployment/payload/release/chancery.so |
| Media type | application/x-elf |
| Report detail | hash\_only |
| Size | 1029064 bytes |
| SHA-256 | 74ab2723e0f02c5e23fa9a4f201f5f3e6db53874392a1212d7449c332193191f |

The exact bytes are retained and signed through the manifest root. The report policy does not text-decode this artifact.

