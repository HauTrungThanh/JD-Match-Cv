# Data model và access patterns

V2 giữ persistence adapters hiện tại; separate-process verification tại [SYSTEM_AUDIT](SYSTEM_AUDIT.md). Local đã thêm derived `job_sort`/seek index và bounded cursor/facets theo ADR0017; AWS giữ haiGSI hash-only/mode legacy. MatchingRun/Result và ATS7status ở V2 là proposal, chưa migration. Phần baseline/lịch sử phía dưới không chứng minh cloud hiện tại hoặc phủ nhận cursor local.

## Bổ sung Phase7 — DOCX local

CVVersion thêm `sourceType:'pdf'|'docx'` trong JSON; legacy suy từ fileName. JD draft mới giữ `sourceType` và `sourceFileKey`; reader không sửa sourcePdfKey của draft cũ. ProcessingTask identity chấp nhận docx, safe/permanent errors thêm unreadable-docx/unsafe-docx/docx-expansion-limit. Parsed JSON DOCX có sourceType/extractionVersion `docx-text-v1` và warning text-only/logical pages, parser/taxonomy v2 giữ nguyên.

Application DOCX thêm sourceType, reviewState=manual, review.manualReview=true/evidence rỗng; không scoring mới. FileName/fileKey/CV pin và copy bất biến giữ nguyên. Mọi private response chọn MIME từ validated filename và buộc DOCX attachment; không public file key. Schema2 additive, không table/index/IAM/migration thật. [ADR0015](adr/0015-bounded-docx-ingestion.md).

## Persistence As-Is

SQLite: `records(key PRIMARY KEY, scope, secondary, value JSON string, expires)` + indexes; rate_limits riêng. DynamoDB: `key:S`, `value:S` serialized JSON, optional `scope:S`, `secondary:S`, `expires:N` TTL; hai GSI projection ALL. `get` AWS consistent read; GSI query eventual. Adapter query hết pages nội bộ, API chưa trả cursor.

| Entity / key | Quan hệ, fields chính | Truy cập / unique / lifecycle |
|---|---|---|
| `user:<normalized email>` | id, role, name, salt/verifier, credentialVersion, profile settings | Get theo email; conditional create unique email; chưa có hard delete account |
| `session:<token hash>` | account reference, credentialVersion, expires | Get token hash; 24h hoặc 30ngày; server kiểm tra hạn, TTL chỉ dọn sau |
| `reset:<token hash>` | account reference, expires | One-time/reset 30phút; không lưu token raw |
| `rate:<hash>` | limit/counter/expiry (AWS) | Throttle; local dùng bảng rate_limits |
| `company:<hash normalized name>` | ownerId, memberIds/memberEmails, logo, profileVersion, industry/description/size/address/website | scope companies; company membership ở server; tên là định danh hiện tại, rename cần thiết kế migration |
| `company-invite:<token hash>` | companyId, inviterId, email, expiresAt | TTL 7ngày, email phải khớp, nhận xong xóa |
| `job:<id>` | ownerId, company, public fields, criteria, criteriaVersion/Locked, dates, state, lifecycleVersion, lifecycleChangedAt/By | scope jobs; legacy missing state=Published; Closed/Archived terminal; Expired derived |
| `application:<hash(candidateId/jobId)>` | candidateId/jobId, fileKey/name, submittedAt, status, review, criteriaVersion; `statusHistoryVersion`, `statusHistory[]`, completeness/review flags | scope `job:<id>`; secondary `candidate:<id>`; unique candidate+job; status/history cùng một CAS write |
| `candidate-profile:<id>` | accountId, resume compatibility pointer, defaultCvId, schemaVersion2, cvCount, updatedAt, professionalProfile, professionalProfileRevision | scope candidate-profiles; owner ghi structured fields qua CAS; HR phụ trách đơn chỉ đọc projection nghề nghiệp allowlist theo ADR0020; resume/library/settings vẫn private |
| `audit:<UTC time>:<uuid>` | actorId/Role, action, resourceType/Id, reason enum, at, expiresAt | scope audit-events; append-only API; TTL90 ngày + query filtering, không raw PII/source/notes |

Files local ở uploads; AWS `cv/` và `logos/`, private. Dates public ISO 8601 hoặc null, formatter VN. Deadline nhập YYYY-MM-DD được chuẩn hóa cuối ngày Asia/Ho_Chi_Minh. Không đổi publishedAt khi chỉnh rubric. F01 không thay field/key/index/schema nào.

Phase1/F02–F03 không đổi persistence schema. Public applicationAvailability và HR assessment là derived response fields, không ghi đè dates/review/application records. Assessment ghi algorithmVersion/criteriaVersion ở response.

P40 bổ sung `statusHistoryVersion=1` và tối đa 8 event trong cùng application record. Event gồm `eventType`, `previousStatus`, `newStatus`, `changedBy`, `changedByName`, `changedByRole`, `changedAt`, `note` (tối đa500 ký tự) và `requestId`. Event tạo cùng application lúc nộp; transition/history cập nhật atomic qua CAS. Ghi chú và history chỉ trả private HR API; candidate projection chỉ trả trạng thái hiện tại. Không thêm table/GSI. Legacy history dry-run plan có inverse CAS rollback; trạng thái kết thúc mơ hồ không bị sửa, snapshot thiếu dữ liệu được đánh dấu incomplete/needs-review; không backfill database thật/cloud.

P41 structured profile gồm skills[], experience[{title,company,startDate,endDate,description}], education[{institution,degree,field,graduationYear}], certifications[], projects[{name,description}], languages[{name,proficiency}], preferences{titles[],locations[],workModes[]}. Không tự suy diễn dữ liệu thiếu, không ghi đè resume/CV versions. P42 application mới pin jobSnapshot public-only cùng transaction, không backfill snapshot lịch sử cho legacy. Lifecycle CAS giữ publishedAt và criteria.

Role administrator thêm vào user record, permissions[] mặc định rỗng; cv:read là quyền tách riêng do local bootstrap cấp lúc tạo. Không có public role creation/elevation. Audit scope query có page adapter SQLite/DynamoDB, không scan hoặc thêm GSI. Cloud IAM ConditionCheckItem/TTL delivery chưa xác minh; task này không gọi AWS.

## Logical ERD — As-Is

```mermaid
erDiagram
  USER ||--o{ SESSION : owns
  USER }o--o{ COMPANY : member
  COMPANY ||--o{ JOB : publishes
  USER ||--o| CANDIDATE_PROFILE : owns
  USER ||--o{ APPLICATION : submits
  JOB ||--o{ APPLICATION : receives
  APPLICATION ||--|| PRIVATE_PDF : references
```

Quan hệ là logical references, không có foreign keys DynamoDB; backend kiểm tra quyền và tồn tại. `company` hiện lưu tên trong job, không giả định có companyId chuẩn ở mọi job legacy.

## Phase2 additive contracts — P10 local

`backend/documents/contracts.mjs` dùng schemaVersion=2 cho CV, CVVersion và candidate-profile được nâng cấp. CV key `cv:<id>`, scope `cvs:<candidateId>`; CVVersion key `cv-version:<versionId>`, scope `cv-versions:<cvId>`. Owner và currentVersionId được kiểm tra tại service. Revision của CV dùng CAS; version payload bất biến, không TTL tự xóa. Profile giữ resume tương thích và defaultCvId. File/parsed JSON private; inline record giới hạn240KiB, PDF3MiB. Xóa mềm CV không xóa versions/file của đơn đã nộp. Dữ liệu PII chưa có purge tự động, xem ADR0008.

Store `transact` hỗ trợ create/update/check/remove có điều kiện,1..25 keys duy nhất. SQLite atomic; AWS command builder test offline, IAM/runtime chưa xác minh. `planLegacyProfile` chỉ trả plan và inverse rollback, không ghi; reader additive deterministic từ owner/fileKey. Tests synthetic chứng minh giữ fields, idempotence và rollback có CAS. Không chạy migration trên DB thật/cloud. Logs [tests](verification/2026-11-29-p10-test.txt), [types/build](verification/2026-11-29-p10-build.txt).

## Target contracts — những phần tiếp theo

Phase2 thêm `job-draft:<id>` scope job-drafts, secondary `company-drafts:<companyId>`; fields/parserVersion/revision/state/parsedKey/sourcePdfKey, confirmedBy/At và publishedFromRevision/jobId khi đăng. `draft-quota:<companyId>` giữ count lifetime<=100. Publish transaction create job Published + seal draft; job schemaVersion2/jdVersion/confirmation references, dates do server cấp. Legacy job thiếu state được đọc là published; explicit non-Published không public/apply/recommend. Không thêm table/GSI/IAM hay TTL cho tài liệu. `CVVersion.processingState` được quyết định một lần khi upload: Completed/Failed, legacy Unprocessed; source version payload không bị sửa/reparse trong Phase2.

Danh sách dưới là mô hình logic đích; CV/CVVersion/ParsedDocument và Draft/publish đã có phần local ở trên, các entity còn lại chưa triển khai.

| Logical entity | Định danh và ownership dự kiến | Access pattern / lưu ý |
|---|---|---|
| CV / CVVersion | cvId + immutable versionId, candidateId | List theo candidate; defaultCV pointer; application pin version; version deletion cần retention policy |
| ParsedDocument | versionId + parserVersion; owner/tenant inherited | Status, normalized fields, unknown reasons, warnings/evidence; raw text lớn ở private object store |
| Job + ParsedJD | jobId + jdVersion, companyId, state, confirmedBy/At | Draft riêng private; public list chỉ Published và eligible; version không tự đổi ngày đăng |
| ProcessingTask | taskId; idempotency key inputHash+version+taskType | State/attempts/lease/nextAttempt/errorCode; lookup owner+type, backlog; raw lỗi không lộ PII |
| MatchingResult / Run | cvVersionId+jdVersion+algorithmVersion+configHash | Historical proposed shape only; fit-score/rank implementation deferred by ADR0010 |
| SkillTaxonomy | catalogVersion + canonicalSkillId | Alias/category/ngôn ngữ; engine không hardcode catalog |
| StatusHistory / Audit | eventId, resourceId, actorId, occurredAt | Append-only per application/resource; atomic with status update; note private, access scoped |
| Conversation / Message | conversationId, participants, tenant/application | Chỉ participants; cursor theo thời gian, dedupe send |
| Notification | recipientId + eventId | In-app unread cursor, idempotent event delivery |

Không mặc định một entity là một table. Khóa vật lý và GSI mới chỉ chốt sau workload/access patterns, không transplant Mongo schemas. Tránh JSON item vượt giới hạn DynamoDB 400KB và GSI ALL nhân chi phí; đo kích thước trước chọn inline/object reference. Không lưu raw CV dài vào mọi matching row.

## Migration gate

Phase3 thêm `processing-task:<sha256 identity>` scope `processing-tasks`, secondary `processing-owner:<ownerId>`. Task metadata, sourceHash/private sourceKey, parser/taxonomy/policy versions, attempts<=3, lease/token/backoff, result key/hash/bytes và history tối đa3 attempts. Không TTL tự xóa. CVVersion immutable thêm processingTaskId; state/result dynamic qua primary task read. JD Draft processingTaskId/sourceKey; Completed finalization cùng draft revision+1 trong transaction. SQLite thêm internal `page(scope,{cursor,limit<=100})`, không đổi schema/index hoặc AWS adapter pagination. Catalog kỹ năng data-only trong source, có version, không có admin edit UI ở phase này. Không backfill dữ liệu đã lưu. Xem [processing](PROCESSING_PIPELINE.md).

P10 cần `schemaVersion`, tolerant legacy reader, fixtures dữ liệu cũ, dry-run count/hash, conditional writes và checkpoint. Additive fields trước, dual-read trước dual-write/backfill. Không suy ra Hired/Rejected từ `Đã kết thúc`; giữ legacy/needs-review. Không xóa CV/application versions đang được tham chiếu. Retention cho CV/task/audit phải được thống nhất trước tự xóa; chưa có policy cleanup PII hoàn chỉnh hiện tại.

Mọi migration AWS cần test local, impact/cost và duyệt mới. Phase này không chạy backfill hay sửa database đang dùng.

## Phase8 additive communication records — local

Các records mới chỉ truy cập primary key, không scope/secondary nên không nhân bản vào GSI ALL. Dùng conditional transaction adapter hiện có, max240KiB mỗi JSON record; không tạo table/index/IAM mới.

| Key | Value / bound |
|---|---|
| `notification-settings:<accountId>` | schemaVersion2/accountId/revision/statusNotifications; tạo mặc định true; candidate-only |
| `notification-inbox:<accountId>` | sequence tăng dần +100 items gần nhất; seq pagination trước mốc, readAt CAS cùng inbox |
| `conversation:<applicationId>` | schemaVersion2/applicationId/messageCount; CAS cấp sequence1..1000 |
| `conversation-chunk:<applicationId>:<page>` | page0-based,20 messages text tối đa2000ký tự/8000bytes mỗi tin; không raw CV/JD/rubric |
| `message-request:<sha256(applicationId:actorId:requestId)>` | Exact message dedupe; cùng transaction chunk/thread; tối đa1000/đơn |
| `conversation-read:<applicationId>:<actorId>` | lastReadSequence chỉ tăng, candidate và từng HR độc lập |

Application+notification atomic, settings guard và inbox CAS bảo vệ opt-out/read races. Message create+request ledger+chunk+thread và HR membership guard atomic. Không backfill thông báo cũ/receipt; không TTL tự xóa messages. Ring100 là retention riêng thông báo, không sửa ATS history. PII retention/export/delete cho messages cần thống nhất trước production; rollback giữ dữ liệu/readers, không purge.

## Phase9 — local index metadata

SQLite records thêm `job_sort TEXT NOT NULL DEFAULT ''`, derived canonical ISO từ value.publishedAt. Plain partial index `(job_sort DESC,key DESC)` chỉ scope jobs/state Published hoặc legacy. Ba facet indexes là builtin JSON expressions title/location/normalized experience. All create/update/CAS/transact/createAndUpdate statements ghi sort cùng value atomically, không sửa JSON dates. Column/seek index thiếu thì rebuild metadata batch100 và create index trong transaction. Chưa đụng DB người dùng; tested temporary legacy DB/reopen/rollback simulation. Rollback drop seek index sau backup, code cũ dùng array; roll-forward tự rebuild. Không UDF persisted dependency. AWS key/GSI/schema giữ nguyên; Proposed sparse jobScope/jobSort index và migration/cost gate tại ADR0017.
