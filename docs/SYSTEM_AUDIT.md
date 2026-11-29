# System Audit & Reconciliation — Intermediate V2

Thu bằng chứng30/11/2026, Asia/Ho_Chi_Minh. Nhánh `intermediate/phase-0-reconciliation`, kế thừa `287ba942372ceab6e855f1e2e4f2c73fc5936687`. [Phạm vi](PROJECT_SCOPE.md), [yêu cầu đầy đủ](INTERMEDIATE_SPEC_V2.md), [roadmap0–7](ROADMAP.md). Audit source, Git read-only và kiểm thử local; không AWS account/deploy/load test.

## 1. Git, backup và checkpoint

- Người dùng xác nhận **main là Basic/backup**. `git ls-remote --heads ... main` trả `46b4cdc364d4c6ca5a45c35833592233874ee34b`; `main`/cached`origin/main` local cùng SHA. Commit cuối refactor là`287ba94`, chưa nằm trong main. Không có tag hiện tại; không cần tạo tag mới để thay vai trò backup của main.
- Root repo `JD-Match-Cv`, origin HTTPS `https://github.com/HauTrungThanh/JD-Match-Cv.git`. Không sửa remote, merge hoặc force push. Banner Compare & pull request không phải bằng chứng merge; SHA/history mới là căn cứ.
- Trước audit có7Markdown modified và2untracked, không staged, không merge conflict. Nhánh phase10 chỉ trỏ code Phase9. Các nhánh cũ giữ nguyên; nhánh phase4 cũ chưa có implementation riêng.
- Checkpoint: `.local/checkpoints/intermediate-v2-before-audit/repository.bundle`,11.465.393bytes; `git bundle verify` đạt, giữ HEAD/main và lịch sử đầy đủ.9doc copy có hash khớp, kèm patch/manifest/status. Không sao lưu DB đang chạy bằng copy file WAL, không đọc credentials/CV thật.
- Git oldest visible commit `5f71148`,28/11/2026 13:10:28+07:00; điều này chứng minh commit sớm nhất nhìn thấy, không tự chứng minh ngày GitHub repository được tạo hoặc12tuần học tập. Main gồm các commit29/11 trước refactor. Không backdate.
- Lệnh đọc remote đầu tiên lỗi dubious ownership trong tài khoản escalation; chạy lại với `git -c safe.directory=<exact checkout> ls-remote <HTTPS repo> main` đạt. Không sửa Git config global.

## 2. Technology và source thực tế

React19/TypeScript5.7/Vite6/lucide/CSS tokens xanh, hash routes; Node22 ESM/native Request/Response; SQLite local, AWS SDKv3 DynamoDB/S3 adapter; unpdf+saxes parser. Không thấy Mongo driver/connection hoặc business writes MongoDB. Không đọc `.env`/AWS cache; chỉ đọc tên cấu hình trong source/template.

`frontend/src/main.tsx`218dòng dispatch route, session, detail và catalogue; `RecruitingDashboard.tsx`509dòng còn gộp HR controls/table/detail. `backend/api.mjs`810dòng còn orchestration routes; documents/processing/taxonomy/jobs/applications/storage đã tách modules. REFACTOR nhỏ theo flow; không tạo nhiều interface rỗng hoặc đổi framework.

API được thấy: auth/session; public jobs/mode/search/facets/detail; companies/logo/invite/members; profile/professional/CV library; applications; HR jobs/drafts/status; operator access/processing/audit/private-CV; notification/settings/thread. Frontend shared types/client dùng các routes này. Operator user/job moderation, candidate withdrawal và versioned MatchingRun/Result chưa có endpoints.

## 3. Database Verification

| Môi trường | Quan sát / kiểm thử | Kết luận |
|---|---|---|
| Basic main | `backend/storage/local-store.mjs` dùng `node:sqlite`, table records/rate_limits và private files. Extract đúng source SHA main, chạy writer và reader ở2process khác nhau | Record, index scope và file tồn tại sau process restart. Không chạy toàn bộ Basic browser |
| Current local | Script thật gọi register/session, jobs, upload/parse CV, apply; đóng process rồi process mới đọc bằng API | Session, job count, CV metadata/parsed document, SHA256 file gốc, CV-version/JD-snapshot của đơn giữ đúng; guest tải CV bị401 |
| AWS | Template/adapter + deployment record29/11; không gọi account trong audit này | DynamoDB/S3 được cấu hình và từng ghi nhận triển khai; chưa nghiệm thu persistence/redeploy current refactor |

Tái lập: `node scripts/verify-local-persistence.mjs`. Dữ liệu tổng hợp tại ignored `.local/persistence-probes`, kiểm tra absolute deletion target trước cleanup. [Raw JSON](verification/2026-11-30-intermediate-v2-persistence.json). [Lỗi ban đầu](verification/2026-11-30-intermediate-v2-persistence-initial.txt): import OS-temp bị sandbox chặn, rồi fixture quên seedJobs; đã sửa harness, không đổi DB để lách test.

Đề xuất giữ DynamoDB production, SQLite dev/test. MongoDB Atlas/RDS không có tích hợp để bảo toàn và tạo migration/network effort không phục vụ scope hiện tại. Chỉ một DB nghiệp vụ trong mỗi môi trường; hai adapter không tự đồng bộ. [DATA_MODEL](DATA_MODEL.md) giữ entity/access-pattern chi tiết; matching result vẫn target.

## 4. Basic / Current / Intermediate / Master reconciliation matrix

| Thành phần | Basic main | Current trước V2 | Intermediate target | Master future | Issue / thay đổi / priority / dependency / AC |
|---|---|---|---|---|---|
| Git/context | Main source/deploy docs | Nhiều nhánh, phase numbers lệch;9doc pending | Main bất biến,0–7,checkpoint/SSoT | Release governance nếu cần | KEEP/FIX P0/A00; SHA main+bundle/docs pass |
| DB/files | SQLite local; DDB/S3 cloud | CV/task/history/notification entities, cursor SQLite | Giữ adapters, schema version/ownership | Search/vector DB khi có nhu cầu | KEEP/COMPLETE P0/D20; local restart pass, cloud gate riêng |
| Auth/tenant | Candidate/recruiter, company membership | Operator role/audit riêng | Basic admin user/job/account moderation | Enterprise identity/tenancy | COMPLETE P0/D22; backend negative tests, không dùng HR admin prefix như operator |
| CV | Một profile PDF | Library/immutable PDF+DOCX versions/evidence | Giữ, UX scan/incomplete/manual rõ | OCR/semantic extraction | KEEP/FIX P0/C30; no PII logs, source retained, owner denies |
| JD | Nhập form/public fields/private rubric | Private drafts/text/PDF/DOCX/confirmation | Structured required/preferred/experience contract | Advanced NLP understanding | COMPLETE P0/D20; validate+confirm, private/public projection |
| Matching | Keyword evidence, HR weighted score và ranking UI; opt-in public recommendation | Rubric backend versioned; structured parser/taxonomy tách rời | Rule engine/report/results/config/rank theo V2 | NLP training/semantic/vector | REFACTOR/COMPLETE P0/M40–43; sau typed input; fixtures/version/unknown/privacy |
| ATS |4status một chiều | Append history, private notes, job snapshot/lifecycle | Withdrawal và7status nếu migration được duyệt | Enterprise ATS/scheduling | KEEP/PROPOSE P0/R50; ended mơ hồ không gán Hired/Rejected |
| Admin | `/api/admin/*` là HR | Operator chỉ processing/audit/CV support permission | User/job/account management có audit | Enterprise moderation | ADD P0/D22; không UI giả, scope/ownership tests |
| Async | Streams application review trên IaC | Durable local CV/JD tasks/worker/recovery | Giữ local, chọn cloud event contract trước rollout | Distributed orchestration | KEEP/COMPLETE P1/W61; current cloud worker chưa xử lý task mới |
| Communication | Chưa có inbox/thread | Local inbox/message thật, scoped/deduped | KEEP vì đang chạy, không thêm email automation | Realtime/interview scheduling | KEEP P1; existing tests/privacy, không xóa để giảm scope |
| Frontend | React/CSS xanh/photos | Modular features; dates, filters, cursor local | State/error/timeout và consistent components | Không định hướng redesign | FIX P0/A02; request timeout/invalidJSON5tests; responsive samples |
| AWS | Biên bản core+async/Budget | Refactor local chưa rollout; GSI hash-only | Ít service, IAM/index/worker phù hợp | Bedrock/StepFunctions/ECS | DEFER cloud mutation/W60–62; cost+approval+canary |
| Evidence | Commits28–29/11/docs | Local reports/logs, cloud historical |12topics/evidence status theo ngày thật | Research benchmark khi có dữ liệu | ADD A03/F72; không giả tuần/accuracy/billing |

Không có module nào bị REMOVE trong audit. Những phần Master chưa hoàn thiện ghi DEFER/PROPOSED, không xóa source hoặc bật UI giả.

## 5. AWS infrastructure report và Intermediate architecture

Nguồn chi tiết: [AWS_SERVICE_INVENTORY](AWS_SERVICE_INVENTORY.md). Region ghi nhận`ap-southeast-1`; Function URL phục vụ React/static/API cùng Lambda; DDB on-demand/haiGSI/TTL; S3 private CV/logo+artifacts; role API/worker; CloudWatch logs7ngày; Streams→review-worker→SQS metadata lỗi; budget5USD cảnh báo, không hard cap. CloudFormation/SAM quản lý stacks.

Chưa có API Gateway/CloudFront/Cognito/Textract/ML service/VPC/NAT trong active template. Queue SQS hiện là failure destination của stream mapping, không queue work đầu vào. Document worker/operator bootstrap/cursor AWS cần integration riêng; thiếu ConditionCheckItem trong role API cho code mới. Alarm chưa SNS action. Không gọi live endpoint/account hoặc coi deployment docs cũ là kiểm chứng hôm nay.

```mermaid
flowchart LR
  B[React + CSS tokens] --> A[Node API / Lambda Function URL]
  A --> P[Auth / company ownership / validation]
  P --> D[DynamoDB cloud OR SQLite local]
  P --> S[S3 private cloud OR local private files]
  P --> C[CV/JD parser + versions đang có]
  P -. proposed .-> M[Rule matching V2 / versioned results]
  D --> T[Cloud application Stream]
  T --> W[Review worker cũ]
  T -->|mapping failure destination| Q[SQS metadata lỗi]
  W --> D
  W --> S
  A -. logs .-> CW[CloudWatch]
  W -. logs .-> CW
```

Solid links thể hiện code hiện có, không chứng minh live; nét đứt proposed matching chưa implement. Worker tài liệu mới chạy riêng local, chưa nối cloud. IAM/CloudFormation/Budgets hỗ trợ vận hành. Không thêm service trong audit, không phát sinh usage cloud do audit; tài nguyên cũ vẫn có thể tính phí.

## 6. Frontend business/skills/design audit

[FRONTEND_AUDIT](FRONTEND_AUDIT.md) có từng page, API, thiếu nghiệp vụ, skill compliance và priority; [DESIGN_SYSTEM](DESIGN_SYSTEM.md) có phân tích CSS gốc thật/font/màu/blur/transition, token mapping và limitations. Chỉ frontend-design tìm thấy/đọc đầy đủ; Taste Skill chưa tìm thấy local, không nhận đã áp dụng.

Browser dùng catalogue/tài khoản tổng hợp riêng`127.0.0.1:4183`, bundle hiện tại; không xem CV cá nhân. Desktop1280:10cards/2cột; tablet768:10cards/2cột; mobile390:5cards/1cột. Detail mobile có deadline/ngày đăng/CTA, auth labels+remember/reset+demo và quay lại đúng job sau login; candidate empty-app state và HR empty table thật. [Raw browser JSON ban đầu](verification/2026-11-30-intermediate-v2-browser.json) có8observations, console errors0. Root scrollWidth không tràn nhưng ảnh HR mobile cho thấy nhóm nút header bị cắt: chỉ kiểm tra root overflow không đủ.

Screenshots: [jobs desktop](verification/2026-11-30-v2-jobs-desktop-loaded.jpg), [mobile](verification/2026-11-30-v2-jobs-mobile.jpg), [tablet](verification/2026-11-30-v2-jobs-tablet.jpg), [detail desktop](verification/2026-11-30-v2-job-detail-desktop.jpg), [detail mobile](verification/2026-11-30-v2-job-detail-mobile.jpg), [auth desktop](verification/2026-11-30-v2-auth-desktop.jpg), [auth mobile](verification/2026-11-30-v2-auth-mobile.jpg), [HR desktop](verification/2026-11-30-v2-hr-desktop.jpg). Ảnh jobs-desktop không có suffix-loaded ghi nhận loading khi resize. Lần đầu ảnh suffix-loaded bị trùng ảnh loading; đã phát hiện khi đối chiếu ảnh/hash và chụp lại viewport sau khi loading biến mất, xác nhận10cards/2cột trong JSON sau sửa. Không dùng ảnh loading thay evidence loaded. Đây là ảnh ngày thu, không chứng minh lịch sử12tuần.

Lỗi HR mobile có [ảnh trước](verification/2026-11-30-v2-hr-mobile.jpg) và [ảnh sau](verification/2026-11-30-v2-hr-mobile-after.jpg). Sửa3dòng CSS trong `frontend/src/styles/public.css`: header xếp dọc dưới730px, nhóm nút chiếm đủ chiều ngang và wrap từ trái; bỏ canh phải riêng ở460px. [DOM sau sửa](verification/2026-11-30-intermediate-v2-browser-after.json) kiểm tra viewport320/390/768/1280: cả5nút hiển thị nằm trong clientWidth, không root overflow, console errors0. Viewport390 có clientWidth375 do scrollbar15px. Không đổi layout/navigation desktop hoặc thẻ việc làm. Chưa kiểm tra đầy đủ mọi dialog và nội dung dài.

## 7. Sửa đã tích hợp và stability gate

| Kiểm tra | Kết quả / nguồn |
|---|---|
| Baseline |70pass/0fail, lint/type/build đạt; [log](verification/2026-11-30-intermediate-v2-baseline-check.txt) |
| HTTP helper |5pass; fetch+body timeout, navigation abort, no write retry, valid null/error/malformed JSON/network và timer cleanup; [log](verification/2026-11-30-intermediate-v2-http-test.txt) |
| Full quality sau sửa |75pass/0fail; lint/type/build đạt; [log cuối gồm CSS fix](verification/2026-11-30-intermediate-v2-check-final.txt); [lần trước CSS](verification/2026-11-30-intermediate-v2-check.txt) giữ để truy vết |
| Packaging/source/docs | Offline AWS package local chạy lại sau CSS đạt;36runtime modules khớp source/import pass,348Markdown links ở lần kiểm tra, source guard330text files/0findings với giới hạn signature; [package](verification/2026-11-30-intermediate-v2-package.txt), [foundation](verification/2026-11-30-intermediate-v2-foundation.txt), [guard](verification/2026-11-30-intermediate-v2-source-guard.txt). Không deploy hoặc full security audit |
| Persistence |4process writer/readers Basic+Current đạt; JSON ở mục3 |
| Browser |8DOM observations ban đầu và4viewport HR sau CSS fix, console0; lỗi bị cắt nút có ảnh trước/sau và rects từng nút; không automated/full E2E |

`shared/http-json.mjs/.d.mts` và `frontend/src/shared/api.ts` giới hạn JSON request35s kể cả body. Timeout không tự retry, hướng kiểm tra dữ liệu đã lưu. Malformed successful JSON không bị biến thành null session. Signal cancel giữ nguyên; network failures có thông báo tiếng Việt. `.github/workflows/local-quality.yml` thêm filter`intermediate/**`, không deploy/credentials. Remote CI chưa xác minh. `scripts/verify-local-persistence.mjs` là harness tái lập, không mở DB người dùng.

Một lần gọi source guard bằng đường dẫn tương đối trả exit0 nhưng không có report; không dùng lần đó làm bằng chứng scan. Đã gọi lại bằng đường dẫn tuyệt đối, kiểm tra JSON có `checked > 0`, ghi nhận330files/0findings trong log cuối. Chưa xác định nguyên nhân của lần không xuất report; không tự kết luận đã sửa lỗi CLI hoặc đã pentest.

## 8. Conflict resolution, Git cleanup, risk và bước tiếp

Không merge conflict ở đầu audit. Xung đột là yêu cầu/phạm vi: V2 rule matching thay trạng thái deferred cũ; ATS7 cần migration; CSS tham chiếu có lỗi nhưng xanh/font hiện tại phải giữ. ADR0019/PROJECT_SCOPE quyết định ưu tiên, original Master/V2 giữ nguyên để truy vết.

Git cleanup: chỉ stage source/docs/tests thuộc audit; giữ node_modules/dist/.local/credentials bị ignore; không xóa nhánh cũ/đổi remote/import public backup có secrets. Main giữ backup; branchV2 mới độc lập. Không tạo lại12tuần lịch sử. Commit mô tả đúng timeout+persistence+audit; remote mutations theo approvalV2, trạng thái thực tế ở PROGRESS.

Blockers/gaps: chưa phê duyệt ATS/schema/algorithm/cloud diff; admin moderation chưa có; raw CV operator download chưa timeout; search company flows unbounded; cloud quota/load/billing/IAM/stream delivery/recovery chưa kiểm chứng; scanOCR future; chưa có automated E2E/contrast audit/malware sandbox; chưa đủ evidence học tập tuần1–9. Dependency source/license reference chưa có LICENSE/COPYING thấy ở root pinned`e0884cb`; không copy code hoặc chạy reference/live.

Workblog/evidence/12topic schedule: [worklog/EVIDENCE_INDEX](worklog/EVIDENCE_INDEX.md). Phase0 đạt phạm vi local; Intermediate toàn bộ chưa hoàn thành. Phase1 tiếp theo chốt typed data/ATS/algorithm proposal trước thay đổi lớn.
