# `DEP-00002` Detailed Evidence Dossier

**Status:** Final

**Owner:** DEPLOYING ENTITY

**Applies to:** ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz on mainnet-beta

**Related:** DEP-00001

---

## Evidence dossier scope

This dossier expands the retained release and deployment evidence into a human-readable evidence record. It does not replace the source files. Every value below is derived from the exact retained bytes identified by path, size, and SHA-256 in the signed batch.

The per-binding report policy is explicit:

- **full** reproduces every structured scalar only for an explicitly allowlisted typed JSON artifact class. Untyped text is never reproduced in full.
- **summary** reproduces a bounded structural preview. Transactions and actions are authoritative only when a registered typed adapter validates their schema and semantic encoding.
- **hash_only** records identity, size, media type, and digest without decoding the payload; canonical checksum sidecars display only their already-validated tuple.

Every decoded file is size-bounded before reading, JSON parsing is depth-bounded and duplicate-key rejecting, scalar/object/array counts are capped, and Markdown output is escaped. Sensitive-name and key-format checks are defense in depth; the security boundary is the typed artifact disclosure allowlist.

## Dossier totals

| Measure | Count |
|---|---|
| Retained source artifacts | 37 |
| Full-detail artifacts | 0 |
| Summary artifacts | 26 |
| Hash-only artifacts | 11 |
| Typed transactions | 1 |
| Typed actions and changes | 0 |
| Receipt-like evidence files | 12 |
| Omitted optional artifacts | 0 |

## Evidence chronology

| Stage | Artifact | Detail | Timestamp | Outcome | Source |
|---|---|---|---|---|---|
| assurance | release-readiness | summary | 2026-07-29T00:00:00.000Z | $.runtime\_readiness=derived\_from\_checksum\_verified\_mainnet\_evidence | artifacts/release-readiness.json |
| assurance | audit-provenance | summary | 2026-09-03T14:41:54.459Z | No top-level outcome field | audits/PROVENANCE.json |
| assurance | formal-readiness-receipt | summary | 2026-09-03T14:53:57.752Z | $.raw\_exit\_status=2 | artifacts/qed-readiness.json |
| assurance | formal-verification-evidence | summary | 2026-09-03T14:53:57.802Z | No top-level outcome field | artifacts/formal-verification-evidence.json |
| release | release-test-receipt | summary | 2026-09-03T14:54:27.041Z | No top-level outcome field | artifacts/release-test-receipt.json |
| release | release-evidence | summary | 2026-09-03T14:54:36.162Z | No top-level outcome field | artifacts/release-evidence.json |
| assurance | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/formal-verification-evidence.sha256 |
| assurance | generated-artifact-digests | summary | Not recorded | No top-level outcome field | artifacts/generated-artifacts.sha256.json |
| assurance | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/qed-readiness.sha256 |
| assurance | audit-manifest | summary | Not recorded | No top-level outcome field | audits/MANIFEST.sha256 |
| assurance | audit-post-audit-findings | summary | Not recorded | No top-level outcome field | audits/POST\_AUDIT\_FINDINGS.json |
| assurance | audit-remediation-ledger | summary | Not recorded | No top-level outcome field | audits/accretion/a26sol1/REMEDIATION\_LEDGER.json |
| assurance | audit-remediation-ledger | summary | Not recorded | No top-level outcome field | audits/accretion/a26sol2/REMEDIATION\_LEDGER.json |
| batch-plan | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/deployment-batch-plan.json.sha256 |
| final-readback | program-metadata-evidence | summary | Not recorded | $.verified=true | .mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json |
| final-readback | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json.sha256 |
| final-verification | verified-build-evidence | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json |
| final-verification | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json.sha256 |
| preflight | deployment-batch-preparation | summary | Not recorded | $.network\_writes\_performed=false | .mainnet/deployment-batch-preparation.json |
| preflight | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | .mainnet/deployment-batch-preparation.json.sha256 |
| release | canonical-program-idl | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/idl.json |
| release | solana-sbf-elf | hash\_only | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/program.so |
| release | source-provenance | summary | Not recorded | No top-level outcome field | .release/source-provenance.json |
| release | release-artifact-attestation | hash\_only | Not recorded | No top-level outcome field | artifacts/release-artifact-attestation.json |
| release | checksum-sidecar | summary | Not recorded | No top-level outcome field | artifacts/release-artifact-attestation.sha256 |
| release | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/release-evidence.sha256 |
| release | checksum-sidecar | hash\_only | Not recorded | No top-level outcome field | artifacts/release-test-receipt.sha256 |
| release | sbf-artifact-manifest | summary | Not recorded | No top-level outcome field | artifacts/sbf-artifact.json |
| upgrade-approval | squads-binding-evidence | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/squads-binding-evidence.json |
| upgrade-approval | upgrade-buffer-binding | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/buffer-bindings/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json |
| upgrade-approval | upgrade-loader-instruction | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/squads-instructions/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json |
| upgrade-candidate | program-upgrade-candidate | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/candidate.json |
| upgrade-execution | program-upgrade-final-evidence | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/releases/2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU.json |
| upgrade-plan | program-upgrade-plan | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-release-plan.json |
| upgrade-preflight | current-program-data-image | hash\_only | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/current-program-data.bin |
| upgrade-preflight | pre-upgrade-anchor | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/pre-upgrade-anchor.json |
| upgrade-record | program-upgrade-record-index | summary | Not recorded | No top-level outcome field | .mainnet/upgrade-records/v1.0.1/RECORD.json |

## Transaction register

| Action | Signature | Slot | Block time | Status | Program ID | Evidence file |
|---|---|---|---|---|---|---|
| Program upgrade | 2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU | 444033132 | Not recorded | finalized | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/upgrade-release.json |

## Transaction details

### Transaction 1: Program upgrade

| Field | Value |
|---|---|
| Label | Program upgrade |
| Signature | 2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU |
| Slot | 444033132 |
| Block time | Not recorded |
| Status | finalized |
| Program ID | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| Evidence file | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/upgrade-release.json |
| JSON path | $.transaction |

#### Recorded transaction context

| JSON path | Type | Value |
|---|---|---|
| $.transaction.sha256 | string | 2d2c04c371a821d17ac82b5316380c44e45e8c0269da685180cfa48f5acc90a3 |

## Action and change register

No structured action or change entries were detected in the retained reportable evidence.


## Action and change details

No action detail records were detected.


## Receipt and verification register

| Stage | Receipt or evidence type | Schema | Version | Timestamp | Outcome | SHA-256 |
|---|---|---|---|---|---|---|
| preflight | deployment-batch-preparation | deployment-release-batch-preparation | 1 | Not recorded | $.network\_writes\_performed=false | a0bfd124d1ba8f37ae9fa67d2251377d4aab6cf441f8af1002916b311b347261 |
| release | release-test-receipt | Not declared | 1 | 2026-09-03T14:54:27.041Z | No top-level outcome field | e90316a77e4d81acaa794ffc2662a74e88526b746051441a603e7997582594fd |
| release | release-evidence | Not declared | 1 | 2026-09-03T14:54:36.162Z | No top-level outcome field | c6f2f45d181e6e4ef7580441d0b43ff19ed9cf57f0c7fabcd9d379fc487a10d7 |
| assurance | formal-verification-evidence | Not declared | 2 | 2026-09-03T14:53:57.802Z | No top-level outcome field | f6f21d12d6b3855d42c90679184512eef712073c59469c7f350970ec64602407 |
| assurance | formal-readiness-receipt | Not declared | 1 | 2026-09-03T14:53:57.752Z | $.raw\_exit\_status=2 | bc0652e7a8c71bd3263ae3564bc795fbd9ae7536ae17986738a67195d4515a22 |
| assurance | release-readiness | Not declared | 1 | 2026-07-29T00:00:00.000Z | $.runtime\_readiness=derived\_from\_checksum\_verified\_mainnet\_evidence | 53d5386fa436b03ca7e1801b797e4b70333778b862edd6279a963d3d8b63642d |
| upgrade-preflight | pre-upgrade-anchor | chancery-pre-upgrade-anchor/v1 | Not declared | Not recorded | No top-level outcome field | fd52c4e82c9fce7b7bd935a684bf110d702e956ae18bfbf85a71b81b3344300c |
| upgrade-approval | upgrade-buffer-binding | chancery-buffer-binding/v1 | Not declared | Not recorded | No top-level outcome field | 345382d1178a4d0cafd7aac3c494434663023177675a5504f3b67830a50cb026 |
| upgrade-approval | squads-binding-evidence | Not declared | Not declared | Not recorded | No top-level outcome field | 46f8211e4377496451ab1847e9f767f7507464824540001908386a549b2a393c |
| upgrade-execution | program-upgrade-final-evidence | chancery-upgrade-release/v1 | Not declared | Not recorded | No top-level outcome field | 51f263d36200eaed0af87947ac9913fbc9811cf04871a1aa1d3c851bd91c21da |
| final-readback | program-metadata-evidence | chancery-upgrade-program-metadata-evidence/v1 | Not declared | Not recorded | $.verified=true | 1de7419cee94e82c32913ed385f28aaac4e5aa5360987488794fc1edc13cea08 |
| final-verification | verified-build-evidence | chancery-upgrade-verified-build-evidence/v1 | Not declared | Not recorded | No top-level outcome field | 94a8e8e055cb16b879190a28a54d6fcc5929e2f3a0de662cf9c2a561063b414c |

## Omitted optional artifacts

No optional planned artifacts were omitted.

## Artifact-by-artifact contents

### Release readiness - artifacts/release-readiness.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | release-readiness |
| Source path | artifacts/release-readiness.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/assurance/release-readiness.json |
| Media type | application/json |
| Report detail | summary |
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
| $.capabilities | object | Object (21 fields) |
| $.notes | array | Array (21 items) |
| $.deferred\_capabilities | object | Object (1 fields) |


### Audit provenance - audits/PROVENANCE.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-provenance |
| Source path | audits/PROVENANCE.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/audit/PROVENANCE.json |
| Media type | application/json |
| Report detail | summary |
| Size | 20165 bytes |
| SHA-256 | 38f688ff7b3f55b2f98d5378d57914ef783c3cd2af74b48a4adbb69f565536c2 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 4 |
| $.generated\_at\_utc | string | 2026-09-03T14:41:54.459Z |
| $.audits | array | Array (2 items) |
| $.assessment | object | Object (11 fields) |
| $.post\_audit\_findings | string | audits/POST\_AUDIT\_FINDINGS.json |
| $.current\_evidence | array | Array (52 items) |
| $.manifest | string | audits/MANIFEST.sha256 |
| $.manifest\_sha256 | string | 001f6bafda0cbf951c8520512b6270e5e37a9c455f776ed5d5a76d716fffd320 |
| $.assessed\_tree | object | Object (4 fields) |
| $.revision\_note | string | String (1737 characters; SHA-256 1d3a46f8fe6d45744d83dcac578218dd957f7c6300d320b1ab31ad00f6ca74d1) |


### Formal readiness receipt - artifacts/qed-readiness.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | formal-readiness-receipt |
| Source path | artifacts/qed-readiness.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/assurance/qed-readiness.json |
| Media type | application/json |
| Report detail | summary |
| Size | 9145 bytes |
| SHA-256 | bc0652e7a8c71bd3263ae3564bc795fbd9ae7536ae17986738a67195d4515a22 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.raw\_exit\_status | number | 2 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.generated\_at | string | 2026-09-03T14:53:57.752Z |
| $.qedgen\_version | string | qedgen 2.42.0 |
| $.canonical\_idl\_sha256 | string | 8a0bf05c739af32cb15dfec02be5680b9e28813185afebd0f90b4237019e1002 |
| $.adapted\_idl\_sha256 | string | 5fde4e3a44fcf153f7e52ade3b7468713f02f7f792313bac0cf644ac4d93fd04 |
| $.baseline\_sha256 | string | 26bf025d6170d256ed11d8b41683fe81732c2df4ee72f18acc01ace408e8258e |
| $.finding\_counts | object | Object (3 fields) |
| $.finding\_fingerprints | array | Array (80 items) |
| $.required\_zero\_findings | array | Array (1 items) |
| $.accepted\_findings | object | Object (3 fields) |
| $.p002\_closed | boolean | true |
| $.raw\_exit\_status | number | 2 |


### Formal verification evidence - artifacts/formal-verification-evidence.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | formal-verification-evidence |
| Source path | artifacts/formal-verification-evidence.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/assurance/formal-verification-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 13802 bytes |
| SHA-256 | f6f21d12d6b3855d42c90679184512eef712073c59469c7f350970ec64602407 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.hash\_algorithm | string | sha256 |
| $.generated\_at | string | 2026-09-03T14:53:57.802Z |
| $.model\_revision | string | 2026-08-16-issue-29-reclaim-model-coverage |
| $.qedgen\_version | string | qedgen 2.42.0 |
| $.lean\_version | string | Lean (version 4.30.0, x86\_64-unknown-linux-gnu, commit d024af099ca4bf2c86f649261ebf59565dc8c622, Release) |
| $.lake\_version | string | Lake version 5.0.0-src+d024af0 (Lean version 4.30.0) |
| $.inputs | object | Object (43 fields) |
| $.readiness | object | Object (5 fields) |
| $.proof\_surface | object | Object (3 fields) |
| $.proof\_summary | object | Object (5 fields) |
| $.results | object | Object (3 fields) |
| $.executions | array | Array (6 items) |


### Release test receipt - artifacts/release-test-receipt.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | release-test-receipt |
| Source path | artifacts/release-test-receipt.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/release-test-receipt.json |
| Media type | application/json |
| Report detail | summary |
| Size | 11453 bytes |
| SHA-256 | e90316a77e4d81acaa794ffc2662a74e88526b746051441a603e7997582594fd |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.evidence\_class | string | self-recorded-execution-log |
| $.generated\_at | string | 2026-09-03T14:54:27.041Z |
| $.source\_revision | string | 0dafa95d1aded954de098208f0f515d436aa496c |
| $.source\_hash | string | 4274b791d3f644aa2c3eb4e33ac13c8c1954546426011ea678dcec0cd2eeee1e |
| $.release\_control\_sha256 | string | 1588b0bbf2c8973e03b20a2bfe865a6741695fb0072e0a4ec1672e72d43e6f22 |
| $.program\_identity | string | mainnet |
| $.sbf\_target\_cluster | string | mainnet-beta |
| $.production\_release | boolean | true |
| $.command | string | node scripts/release/RunReleaseSuite.mjs mainnet |
| $.artifact | object | Object (3 fields) |
| $.suites | object | Object (12 fields) |
| $.formal\_verification | object | Object (5 fields) |
| $.executions | array | Array (30 items) |
| $.ci | object | Object (4 fields) |


### Release evidence - artifacts/release-evidence.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | release-evidence |
| Source path | artifacts/release-evidence.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/release-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 4360 bytes |
| SHA-256 | c6f2f45d181e6e4ef7580441d0b43ff19ed9cf57f0c7fabcd9d379fc487a10d7 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.generated\_at | string | 2026-09-03T14:54:36.162Z |
| $.source\_revision | string | 0dafa95d1aded954de098208f0f515d436aa496c |
| $.source\_hash | string | 4274b791d3f644aa2c3eb4e33ac13c8c1954546426011ea678dcec0cd2eeee1e |
| $.source\_release | string | chancery-v1.0.1 |
| $.release\_control\_sha256 | string | 1588b0bbf2c8973e03b20a2bfe865a6741695fb0072e0a4ec1672e72d43e6f22 |
| $.program\_identity | string | mainnet |
| $.sbf\_target\_cluster | string | mainnet-beta |
| $.production\_release | boolean | true |
| $.artifact | object | Object (5 fields) |
| $.formal\_verification | object | Object (5 fields) |
| $.test\_receipt | object | Object (4 fields) |
| $.inputs | object | Object (21 fields) |
| $.test\_suites | object | Object (12 fields) |
| $.ci | object | Object (4 fields) |


### Checksum sidecar - artifacts/formal-verification-evidence.sha256

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | checksum-sidecar |
| Source path | artifacts/formal-verification-evidence.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/assurance/formal-verification-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 110 bytes |
| SHA-256 | c820c66e08546f98960f1578e529393b32d1cb2d569f415e3f9e96b88fbf4a4d |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | f6f21d12d6b3855d42c90679184512eef712073c59469c7f350970ec64602407 |
| $.referenced\_path | string | artifacts/formal-verification-evidence.json |


### Generated artifact digests - artifacts/generated-artifacts.sha256.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | generated-artifact-digests |
| Source path | artifacts/generated-artifacts.sha256.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/assurance/generated-artifacts.sha256.json |
| Media type | application/json |
| Report detail | summary |
| Size | 37734 bytes |
| SHA-256 | 7e3f0186cf93aa166cd64740ebc56afe26c7a73be7f5f39a87a13cfc3ce38d8d |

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
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/assurance/qed-readiness.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 95 bytes |
| SHA-256 | 68cfc436f7917d3594dac5e4a76767b39c4af8c0d27e5f68d624f82e6b85f33c |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | bc0652e7a8c71bd3263ae3564bc795fbd9ae7536ae17986738a67195d4515a22 |
| $.referenced\_path | string | artifacts/qed-readiness.json |


### Audit manifest - audits/MANIFEST.sha256

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-manifest |
| Source path | audits/MANIFEST.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/audit/MANIFEST.sha256 |
| Media type | text/plain |
| Report detail | summary |
| Size | 2823 bytes |
| SHA-256 | 001f6bafda0cbf951c8520512b6270e5e37a9c455f776ed5d5a76d716fffd320 |

#### Text contents

| Path | Type | Value |
|---|---|---|
| $ | string | fb7e44a857b856bb99b02b3bbeadffbd049d4a1b961c349409a20c59265be663  BEHAVIORAL\_CHANGES.md<br>6713fb93c5314f4e8a8eff58d9c66859458ad5cacf1957bb257fb41b2b16a9f3  POST\_AUDIT\_FINDINGS.json<br>72dbfa281906b3a0409b8fb1ae3df3830c37644ce49fa71da436b81dd5281f28  POST\_AUDIT\_FINDINGS\_REMEDIATION\_PROVENANCE.md<br>55e181ee6cf69d205089dd74c818ebb031ce96786956380fd30acc267dc1ab91  README.md<br>095ca243efb78d27e3f498b03effbfeeff9988e3a529c84bda19526710b471cb  accretion/README.md<br>38ee5630fe898ab9297e2e744be5dcee2c2fbe20848a3691fe9536e0b97877f0  accretion/a26sol1/COMMENTS.md<br>99afb7a7665abfd02abf03e6612fd3c3906651bdea7b6d92e66facbe8e5187a8  accretion/a26sol1/ISSUE\_INDEX.md<br>a25064b4de2e856b7d778a2a6ac373b593b4f6e04d0f03c98450db80d1b1a556  accretion/a26sol1/RECORD.md<br>a1f99df026ecb191abcc7e848d07fcd17fa9f00b93a1070b39fcd954ee6f425b  accretion/a26sol1/REMEDIATION\_LEDGER.json<br>014e0e23370bd1fb0fed821166d666b599344fdfd22c693d65f6dfa1c850b35d  accretion/a26sol1/comments.json<br>ee465988a47717cba359b27bd118c4e41ac89f38fbc5a2d7b1f7ab9ecbe5ad82  accretion/a26sol1/issues.json<br>5c43f1b7999c5e981533bfeeedd397c5f0321eac94beacc102f24f0753316a80  accretion/a26sol2/COMMENTS.md<br>[summary: 28 lines, 2823 characters, SHA-256 001f6bafda0cbf951c8520512b6270e5e37a9c455f776ed5d5a76d716fffd320] |


### Audit post audit findings - audits/POST\_AUDIT\_FINDINGS.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-post-audit-findings |
| Source path | audits/POST\_AUDIT\_FINDINGS.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/audit/POST\_AUDIT\_FINDINGS.json |
| Media type | application/json |
| Report detail | summary |
| Size | 4742 bytes |
| SHA-256 | 6713fb93c5314f4e8a8eff58d9c66859458ad5cacf1957bb257fb41b2b16a9f3 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.note | string | Chancery-internal findings raised outside the external audit repositories. Per-audit external findings live in the audit ledgers under audits/accretion/. |
| $.findings | array | Array (13 items) |


### Audit remediation ledger - audits/accretion/a26sol1/REMEDIATION\_LEDGER.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-remediation-ledger |
| Source path | audits/accretion/a26sol1/REMEDIATION\_LEDGER.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/audit/a26sol1/REMEDIATION\_LEDGER.json |
| Media type | application/json |
| Report detail | summary |
| Size | 101831 bytes |
| SHA-256 | a1f99df026ecb191abcc7e848d07fcd17fa9f00b93a1070b39fcd954ee6f425b |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.audit\_id | string | A26SOL1 |
| $.audit\_repository | string | accretion-xyz/2026-solomon-dao-chancery-audit-A26SOL1 |
| $.summary | object | Object (8 fields) |
| $.issues | array | Array (73 items) |


### Audit remediation ledger - audits/accretion/a26sol2/REMEDIATION\_LEDGER.json

| Field | Value |
|---|---|
| Stage | assurance |
| Artifact type | audit-remediation-ledger |
| Source path | audits/accretion/a26sol2/REMEDIATION\_LEDGER.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/audit/a26sol2/REMEDIATION\_LEDGER.json |
| Media type | application/json |
| Report detail | summary |
| Size | 51661 bytes |
| SHA-256 | 5d28747562c753e93db0a4e428094d12347dc09b4355182c6b02bb980867e560 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 2 |
| $.audit\_id | string | A26SOL2 |
| $.audit\_repository | string | accretion-xyz/2026-solomon-labs-audit-A26SOL2 |
| $.summary | object | Object (8 fields) |
| $.issues | array | Array (31 items) |


### Checksum sidecar - .mainnet/deployment-batch-plan.json.sha256

| Field | Value |
|---|---|
| Stage | batch-plan |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/deployment-batch-plan.json.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/deployment/deployment-batch-plan.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 102 bytes |
| SHA-256 | 31bd029abcd72e59406209b4aaf0411c5d7cd97281f9bff3640df73a2e2eb612 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 55a3f1535a0e247dfa665ab108feed19cd2b623dcf69596db35a597d981d85ce |
| $.referenced\_path | string | .mainnet/deployment-batch-plan.json |


### Program metadata evidence - .mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json

| Field | Value |
|---|---|
| Stage | final-readback |
| Artifact type | program-metadata-evidence |
| Source path | .mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/program-metadata-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 2351 bytes |
| SHA-256 | 1de7419cee94e82c32913ed385f28aaac4e5aa5360987488794fc1edc13cea08 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.verified | boolean | true |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema | string | chancery-upgrade-program-metadata-evidence/v1 |
| $.captured\_at\_utc | string | 2026-09-03T18:48:22.969Z |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.candidate\_record\_sha256 | string | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |
| $.endpoints | array | Array (2 items) |
| $.seeds | array | Array (2 items) |
| $.verified | boolean | true |


### Checksum sidecar - .mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | final-readback |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/program-metadata-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 130 bytes |
| SHA-256 | 53bd546a69bb1660300d34fbf4921e906e71aa63f501d1cac3162e703a9b1d05 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 1de7419cee94e82c32913ed385f28aaac4e5aa5360987488794fc1edc13cea08 |
| $.referenced\_path | string | .mainnet/upgrade-v1.0.1/metadata/program-metadata-evidence.json |


### Verified build evidence - .mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | verified-build-evidence |
| Source path | .mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/verified-build-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 2232 bytes |
| SHA-256 | 94a8e8e055cb16b879190a28a54d6fcc5929e2f3a0de662cf9c2a561063b414c |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema | string | chancery-upgrade-verified-build-evidence/v1 |
| $.captured\_at\_utc | string | 2026-09-03T18:48:23.166Z |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.candidate\_record\_sha256 | string | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |
| $.uploader | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.repository\_url | string | https://github.com/SolomonLabs/chancery.git |
| $.commit | string | 0dafa95d1aded954de098208f0f515d436aa496c |
| $.candidate\_executable\_hash | string | ade6be80748d4a3013bd941bbaf31cad0c125d75fe5d53c9035545be42da2ed1 |
| $.pda\_listing | object | Object (3 fields) |
| $.remote\_job | null | null |


### Checksum sidecar - .mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json.sha256

| Field | Value |
|---|---|
| Stage | final-verification |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/verified-build-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 128 bytes |
| SHA-256 | a6548d16ccd627adc9dcc00c3bbf5f8ed6286faeec97bf2b75fbcccac8490e87 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 94a8e8e055cb16b879190a28a54d6fcc5929e2f3a0de662cf9c2a561063b414c |
| $.referenced\_path | string | .mainnet/upgrade-v1.0.1/metadata/verified-build-evidence.json |


### Deployment batch preparation - .mainnet/deployment-batch-preparation.json

| Field | Value |
|---|---|
| Stage | preflight |
| Artifact type | deployment-batch-preparation |
| Source path | .mainnet/deployment-batch-preparation.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/deployment/deployment-batch-preparation.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1276 bytes |
| SHA-256 | a0bfd124d1ba8f37ae9fa67d2251377d4aab6cf441f8af1002916b311b347261 |

#### Outcomes and status

| Field | Type | Value |
|---|---|---|
| $.network\_writes\_performed | boolean | false |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema | string | deployment-release-batch-preparation |
| $.schema\_version | number | 1 |
| $.prepared\_at\_utc | string | 2026-09-03T19:05:15.394Z |
| $.batch\_id | string | DEP-00002 |
| $.record\_id | string | DEP-00002 |
| $.batch\_kind | string | program\_upgrade |
| $.sequence | number | 2 |
| $.network | string | mainnet |
| $.cluster | string | mainnet-beta |
| $.program\_id | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.prepared\_batch\_directory | string | .mainnet/deployment-batches/.prepared/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1 |
| $.record\_directory | string | .mainnet/deployment-batches/.prepared/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1 |
| $.plan\_path | string | .mainnet/deployment-batch-plan.json |
| $.plan\_sha256 | string | fb7308297759ccae8803855e34817a591886d253b36b8c6850e4bb2d5e9869d8 |
| $.plan\_file\_sha256 | string | 55a3f1535a0e247dfa665ab108feed19cd2b623dcf69596db35a597d981d85ce |
| $.expected\_deployer\_public\_key | string | Auth1vhLrYyx3wELRP21HJMdER9AEZQvm7enNKRnTpq8 |
| $.source\_release | string | chancery-v1.0.1 |
| $.source\_revision | string | 0dafa95d1aded954de098208f0f515d436aa496c |
| $.release\_evidence\_sha256 | string | c6f2f45d181e6e4ef7580441d0b43ff19ed9cf57f0c7fabcd9d379fc487a10d7 |
| $.previous\_batch\_packet\_retained | boolean | true |
| $.network\_writes\_performed | boolean | false |


### Checksum sidecar - .mainnet/deployment-batch-preparation.json.sha256

| Field | Value |
|---|---|
| Stage | preflight |
| Artifact type | checksum-sidecar |
| Source path | .mainnet/deployment-batch-preparation.json.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/deployment/deployment-batch-preparation.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 109 bytes |
| SHA-256 | bdee01f5358680fe9bf5707f55da7a62292263124c3a0aa406faab7867ea1c1b |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | a0bfd124d1ba8f37ae9fa67d2251377d4aab6cf441f8af1002916b311b347261 |
| $.referenced\_path | string | .mainnet/deployment-batch-preparation.json |


### Canonical program idl - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/idl.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | canonical-program-idl |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/idl.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/interface/idl.json |
| Media type | application/json |
| Report detail | summary |
| Size | 685740 bytes |
| SHA-256 | 8a0bf05c739af32cb15dfec02be5680b9e28813185afebd0f90b4237019e1002 |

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
| $.constants | array | Array (398 items) |


### Solana sbf elf - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/program.so

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | solana-sbf-elf |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/artifacts/candidate/program.so |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/chancery.so |
| Media type | application/x-elf |
| Report detail | hash\_only |
| Size | 1036752 bytes |
| SHA-256 | 1460e69a8e0330a67d73556e6c7690a1b449d54e7e1c3f3f6ab638768c714830 |

The exact bytes are retained and signed through the manifest root. The report policy does not text-decode this artifact.


### Source provenance - .release/source-provenance.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | source-provenance |
| Source path | .release/source-provenance.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/source-provenance.json |
| Media type | application/json |
| Report detail | summary |
| Size | 384 bytes |
| SHA-256 | 5a18728d8def43dfba2cf8328a47d7572b828e2e97d08d33af2bbf1febe096b4 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.source\_revision | string | 0dafa95d1aded954de098208f0f515d436aa496c |
| $.source\_hash | string | 4274b791d3f644aa2c3eb4e33ac13c8c1954546426011ea678dcec0cd2eeee1e |
| $.source\_release | string | chancery-v1.0.1 |
| $.ci | object | Object (4 fields) |


### Release artifact attestation - artifacts/release-artifact-attestation.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | release-artifact-attestation |
| Source path | artifacts/release-artifact-attestation.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/release-artifact-attestation.json |
| Media type | application/json |
| Report detail | hash\_only |
| Size | 5238 bytes |
| SHA-256 | 6d17bbddd13dc5a7a265ad8ae971c736db7b3a9f2ecc1e554378c9b2b850b8bd |

The exact bytes are retained and signed through the manifest root. The report policy does not text-decode this artifact.


### Checksum sidecar - artifacts/release-artifact-attestation.sha256

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | checksum-sidecar |
| Source path | artifacts/release-artifact-attestation.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/release-artifact-attestation.sha256 |
| Media type | text/plain |
| Report detail | summary |
| Size | 110 bytes |
| SHA-256 | 338822ac32c9678ceff3248b9ac984e5d851f909ea11d822ccd2a7c8cedaf761 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | 6d17bbddd13dc5a7a265ad8ae971c736db7b3a9f2ecc1e554378c9b2b850b8bd |
| $.referenced\_path | string | artifacts/release-artifact-attestation.json |


### Checksum sidecar - artifacts/release-evidence.sha256

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | checksum-sidecar |
| Source path | artifacts/release-evidence.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/release-evidence.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 98 bytes |
| SHA-256 | 7dda8cac01a37cf787978fa922cadd3de9e034b34993adb542366d68f1ccc359 |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | c6f2f45d181e6e4ef7580441d0b43ff19ed9cf57f0c7fabcd9d379fc487a10d7 |
| $.referenced\_path | string | artifacts/release-evidence.json |


### Checksum sidecar - artifacts/release-test-receipt.sha256

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | checksum-sidecar |
| Source path | artifacts/release-test-receipt.sha256 |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/release-test-receipt.sha256 |
| Media type | text/plain |
| Report detail | hash\_only |
| Size | 102 bytes |
| SHA-256 | fd81b788a8dfb60620ff6234296dc7fd24a0d750460bbdfaaeb940eb6ba7749d |

#### Checksum sidecar contents

| JSON-like path | Type | Value |
|---|---|---|
| $.expected\_sha256 | string | e90316a77e4d81acaa794ffc2662a74e88526b746051441a603e7997582594fd |
| $.referenced\_path | string | artifacts/release-test-receipt.json |


### Sbf artifact manifest - artifacts/sbf-artifact.json

| Field | Value |
|---|---|
| Stage | release |
| Artifact type | sbf-artifact-manifest |
| Source path | artifacts/sbf-artifact.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/release/sbf-artifact.json |
| Media type | application/json |
| Report detail | summary |
| Size | 742 bytes |
| SHA-256 | bd18e97432df9261ccc3a34f3cc68c88e92419cb85e055b7f596c69059b327d6 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema\_version | number | 1 |
| $.hash\_algorithm | string | sha256 |
| $.program\_identity | string | mainnet |
| $.sbf\_target\_cluster | string | mainnet-beta |
| $.production\_release | boolean | true |
| $.embed\_metadata | boolean | true |
| $.source\_hash | string | 4274b791d3f644aa2c3eb4e33ac13c8c1954546426011ea678dcec0cd2eeee1e |
| $.build\_profile\_path | string | config/builds/mainnet.json |
| $.build\_profile\_sha256 | string | 70d34e7595f84e2405b65b01f3528b5138db4309ee71908a7c2bc384b9dad9f3 |
| $.source\_provenance\_path | string | .release/source-provenance.json |
| $.source\_provenance\_sha256 | string | b949827cdd32d912b8f0f7c3e0506dfc5280eadc56317610c8b3eb4afc133aea |
| $.artifact\_path | string | target/deploy/chancery.so |
| $.artifact\_sha256 | string | 1460e69a8e0330a67d73556e6c7690a1b449d54e7e1c3f3f6ab638768c714830 |


### Squads binding evidence - .mainnet/upgrade-records/v1.0.1/squads-binding-evidence.json

| Field | Value |
|---|---|
| Stage | upgrade-approval |
| Artifact type | squads-binding-evidence |
| Source path | .mainnet/upgrade-records/v1.0.1/squads-binding-evidence.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/squads-binding-evidence.json |
| Media type | application/json |
| Report detail | summary |
| Size | 24650 bytes |
| SHA-256 | 46f8211e4377496451ab1847e9f767f7507464824540001908386a549b2a393c |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.format | string | chancery.squads-upgrade-binding-evidence.v2 |
| $.request | object | Object (4 fields) |
| $.requestSha256 | string | 32171335f576e48564e15c562f8d7fe733ace4692822929dc19e11ec637b85e2 |
| $.squadsCodec | object | Object (4 fields) |
| $.observations | object | Object (2 fields) |
| $.verification | object | Object (7 fields) |
| $.seal | object | Object (2 fields) |


### Upgrade buffer binding - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/buffer-bindings/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json

| Field | Value |
|---|---|
| Stage | upgrade-approval |
| Artifact type | upgrade-buffer-binding |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/buffer-bindings/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/buffer-binding.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1273 bytes |
| SHA-256 | 345382d1178a4d0cafd7aac3c494434663023177675a5504f3b67830a50cb026 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.anchorSha256 | string | fd52c4e82c9fce7b7bd935a684bf110d702e956ae18bfbf85a71b81b3344300c |
| $.authorityAddress | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |
| $.buffer | object | Object (7 fields) |
| $.bufferAddress | string | 14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M |
| $.bufferImage | object | Object (2 fields) |
| $.candidateSha256 | string | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |
| $.instructionSha256 | string | b10264fa841c283b604b65f67364e0c5af130feb4d691ea4fdf62b1515809ff6 |
| $.programAddress | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programDataAddress | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.schema | string | chancery-buffer-binding/v1 |
| $.spillAddress | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |


### Upgrade loader instruction - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/squads-instructions/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json

| Field | Value |
|---|---|
| Stage | upgrade-approval |
| Artifact type | upgrade-loader-instruction |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/squads-instructions/14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M-Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/squads-instruction.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1496 bytes |
| SHA-256 | b10264fa841c283b604b65f67364e0c5af130feb4d691ea4fdf62b1515809ff6 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.anchorSha256 | string | fd52c4e82c9fce7b7bd935a684bf110d702e956ae18bfbf85a71b81b3344300c |
| $.bufferAddress | string | 14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M |
| $.candidateSha256 | string | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |
| $.instruction | object | Object (5 fields) |
| $.programAddress | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programDataAddress | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.schema | string | chancery-squads-upgrade-instruction/v1 |
| $.spillAddress | string | Govn5WGvmeW6g4cGHYVKq3Hd8H758C7Bv27D8dZ5a34d |
| $.squadsProgramAddress | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |


### Program upgrade candidate - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/candidate.json

| Field | Value |
|---|---|
| Stage | upgrade-candidate |
| Artifact type | program-upgrade-candidate |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/candidate.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/candidate.json |
| Media type | application/json |
| Report detail | summary |
| Size | 7455 bytes |
| SHA-256 | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.artifactPlanSha256 | string | c932166970932cebe597244bbb0c2c13e7e36c3ecfb9002d1e3cd9343f0399dd |
| $.artifacts | object | Object (2 fields) |
| $.fromVersion | string | 1.0.0 |
| $.programAddress | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.schema | string | chancery-upgrade-candidate/v1 |
| $.toVersion | string | 1.0.1 |


### Program upgrade final evidence - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/releases/2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU.json

| Field | Value |
|---|---|
| Stage | upgrade-execution |
| Artifact type | program-upgrade-final-evidence |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/releases/2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/upgrade-release.json |
| Media type | application/json |
| Report detail | summary |
| Size | 4411 bytes |
| SHA-256 | 51f263d36200eaed0af87947ac9913fbc9811cf04871a1aa1d3c851bd91c21da |

#### Transactions

| Action | Signature | Slot | Block time | Status | Program ID |
|---|---|---|---|---|---|
| Program upgrade | 2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU | 444033132 | Not recorded | finalized | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.anchorSha256 | string | fd52c4e82c9fce7b7bd935a684bf110d702e956ae18bfbf85a71b81b3344300c |
| $.bindingSha256 | string | 345382d1178a4d0cafd7aac3c494434663023177675a5504f3b67830a50cb026 |
| $.bufferAddress | string | 14dha8fEKiAw1KTjJbCsuczuUxXjbGkZ6hVwoBE77s2M |
| $.candidateImage | object | Object (5 fields) |
| $.candidateSha256 | string | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |
| $.closedBuffer | object | Object (3 fields) |
| $.fromVersion | string | 1.0.0 |
| $.instructionSha256 | string | b10264fa841c283b604b65f67364e0c5af130feb4d691ea4fdf62b1515809ff6 |
| $.postUpgrade | object | Object (4 fields) |
| $.programAddress | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programDataAddress | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.schema | string | chancery-upgrade-release/v1 |
| $.toVersion | string | 1.0.1 |
| $.transaction | object | Object (5 fields) |


### Program upgrade plan - .mainnet/upgrade-records/v1.0.1/upgrade-release-plan.json

| Field | Value |
|---|---|
| Stage | upgrade-plan |
| Artifact type | program-upgrade-plan |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-release-plan.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/upgrade-release-plan.json |
| Media type | application/json |
| Report detail | summary |
| Size | 5791 bytes |
| SHA-256 | a34ba33705f3a44d15527eebfba682baddb373faf8d6d82b6a7a69af5a234590 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.schema | string | chancery-program-upgrade-plan/v1 |
| $.programAddress | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.release | object | Object (2 fields) |
| $.upgradeAuthority | object | Object (3 fields) |
| $.rpcObservations | array | Array (2 items) |
| $.workspace | string | upgrade-v1.0.1 |


### Current program data image - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/current-program-data.bin

| Field | Value |
|---|---|
| Stage | upgrade-preflight |
| Artifact type | current-program-data-image |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/current-program-data.bin |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/current-program-data.bin |
| Media type | application/octet-stream |
| Report detail | hash\_only |
| Size | 1039312 bytes |
| SHA-256 | 2ad45dadf932e499c0239f982cd0b9556db19f026a7d6f8939c7f2473b9a0fc5 |

The exact bytes are retained and signed through the manifest root. The report policy does not text-decode this artifact.


### Pre upgrade anchor - .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/pre-upgrade-anchor.json

| Field | Value |
|---|---|
| Stage | upgrade-preflight |
| Artifact type | pre-upgrade-anchor |
| Source path | .mainnet/upgrade-records/v1.0.1/upgrade-v1.0.1/pre-upgrade-anchor.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/pre-upgrade-anchor.json |
| Media type | application/json |
| Report detail | summary |
| Size | 1791 bytes |
| SHA-256 | fd52c4e82c9fce7b7bd935a684bf110d702e956ae18bfbf85a71b81b3344300c |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.candidateProgramDataCapacity | object | Object (3 fields) |
| $.candidateSha256 | string | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |
| $.currentProgramDataImage | object | Object (3 fields) |
| $.program | object | Object (7 fields) |
| $.programAddress | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programData | object | Object (7 fields) |
| $.programDataAddress | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.programDataSlot | string | 444029583 |
| $.schema | string | chancery-pre-upgrade-anchor/v1 |
| $.squadsProgramAddress | string | SQDS4ep65T869zMMBKyuUq6aD6EgTu8psMjkvj52pCf |
| $.upgradeAuthorityAddress | string | 934modVoNj5TUV69Ub3YXJAvGxWvpqRiHAydTadJxA2L |


### Program upgrade record index - .mainnet/upgrade-records/v1.0.1/RECORD.json

| Field | Value |
|---|---|
| Stage | upgrade-record |
| Artifact type | program-upgrade-record-index |
| Source path | .mainnet/upgrade-records/v1.0.1/RECORD.json |
| Retained path | records/DEP-00002-chancery-mainnet-program-upgrade-v1-0-1/payload/upgrade/RECORD.json |
| Media type | application/json |
| Report detail | summary |
| Size | 6330 bytes |
| SHA-256 | 7f17f3af8f55390e98148a3567fa2cfb6dd8425663ca0623df5762b5072c7444 |

#### Structured file contents

| JSON path | Type | Value |
|---|---|---|
| $.anchorSha256 | string | fd52c4e82c9fce7b7bd935a684bf110d702e956ae18bfbf85a71b81b3344300c |
| $.bindingSha256 | string | 345382d1178a4d0cafd7aac3c494434663023177675a5504f3b67830a50cb026 |
| $.candidateSha256 | string | aaa2d9ef757e7b0f86135e13a628baea68408ef039a09adeda526a80e045a716 |
| $.files | array | Array (34 items) |
| $.fromVersion | string | 1.0.0 |
| $.instructionSha256 | string | b10264fa841c283b604b65f67364e0c5af130feb4d691ea4fdf62b1515809ff6 |
| $.plan | object | Object (2 fields) |
| $.programAddress | string | ChnryP5RcZtMvP8vvVyPGUhwCg6uDJc53vCe3sxr11Sz |
| $.programDataAddress | string | BWgWFgZxxF2ndC9PgKS5Fa8c2Nv3PUS34mGbvuBw95Ln |
| $.releaseSha256 | string | 51f263d36200eaed0af87947ac9913fbc9811cf04871a1aa1d3c851bd91c21da |
| $.schema | string | chancery-upgrade-record/v1 |
| $.squadsBindingEvidence | object | Object (2 fields) |
| $.toVersion | string | 1.0.1 |
| $.transactionSignature | string | 2RKLV7iXyCUHVrfWxABeARcjukHV6W7qxED1WSRvY3PoeVyNxuEniPThwcACsQ7Gc3eGVugBRKJNrYpw21RM7qCU |
| $.workspace | string | upgrade-v1.0.1 |

