# Security và privacy boundaries

As-Is findings from source review, not penetration test. CV contains PII. Threat model and permission boundary take priority over UI hiding.

| Asset | Threat | Current control seen | Gap / next verification |
|---|---|---|---|
| Session/password | theft, brute force, fixation | scrypt salt/verifier, opaque hash session, HttpOnly Secure `__Host-` on https, same-origin mutations, throttle, credentialVersion | no external pen test; rate limit persistence/cloud isolation |
| CV/logo object | IDOR, public leakage | private S3/local; candidate owner + cv/version relationship; company scope for HR; no-store PDF/JSON, PDF nosniff/sandbox | no independent malware scan; retained versions not hard delete |
| Private rubric/evidence | candidate exposure | public-job allowlist, public application projection, privateApplication only owned HR route | every future endpoint needs projection test |
| Company tenant | HR cross-tenant | hasCompanyAccess/ownedJob and CAS versions | audit all new operations; role prefix admin is HR, not global admin |
| Upload/parser | polyglot/parser bomb/OCR abuse | PDF extension/type/signature +3MiB; page40/text120000/image16MP bounds; eval disabled; parsed JSON private | no CPU/memory process isolation/hard timeout or malware scan; OCR/native tools future risks |
| Recommendation | unintended processing/data leak | explicit opt-in false, default CV requirement, public projection, deadline eligibility; Draft excluded | request reparses file, reads all jobs, lacks cache |
| Logging | CV/credential leakage | worker logs only event + record identifier in failure handler | review API logs; no raw errors/text/tokens/phone/email |
| AWS identity | privilege escalation/cost | FunctionURL app auth; scoped per-path object permissions and table index | no live policy scan in this task; alarms no SNS action |

## Non-negotiable contract

Backend authorization on every resource. Candidate must own CV/application/profile; HR membership must grant company/job; admin must be distinct least-privilege role before use. Default deny unknown roles/routes. Public API is explicit allowlist. Use parameter/input validation and output projection. No raw PDF, token, password, email, phone or extracted contact in normal logs. Internal rubric/weights/HR notes stay private; candidate reasons cite public JD. Score never auto decides hire/reject. No protected personal attributes.

## Testing checklist

401 no session; 403 wrong role/origin; 404 other tenant; ownership after legacy lookup; guess IDs; expired/revoked session; stale compare-and-swap; simultaneous transitions; oversize/malformed PDFs, PDF polyglot; rate limit; output schema asserts forbidden fields absent. Future worker idempotency, lease expiry, bounded retry/DLQ. Traces use synthetic IDs/data. Do not test reference's public endpoint.

## Data lifecycle questions before migration

Define candidate deletion, withdrawn application legal retention, CV version retention, processing output/retry retention, log retention and account export. Current template has DynamoDB TTL for session/reset/rate but not comprehensive CV retention. S3 lifetime/backups and object deletion need explicit policy. Encrypt-in-transit; S3 SSE-S3 currently. Choose KMS only with key cost/access/rotation plan. Never put secret in `infra/template.yaml` source.
