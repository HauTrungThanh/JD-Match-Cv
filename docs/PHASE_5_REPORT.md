# Phase 5 — ATS, hồ sơ, vòng đời tin và quản trị

Ngày 29/11/2026, Asia/Ho_Chi_Minh. Nhánh `phase-5-ats-history`, base `phase-3-processing-foundation@b5744c8bebb451f940341920730f7ce15de86554`. Không merge main. Push/ref xem [PROGRESS](PROGRESS.md). P30–P33 deferred theo ADR0010, không coi đã hoàn thành.

## Mục tiêu và phạm vi hoàn tất local

| Task | Kết quả |
|---|---|
| P40a | Planner dry-run/idempotence/inverse CAS rollback. Legacy terminal mơ hồ giữ nguyên, không bịa actor/thời điểm. Không chạy migration DB thật. |
| P40b | ATS forward-only append actor/time/private note/requestId atomic cùng status, replay không nhân đôi; request ID khác payload bị từ chối. HR timeline/note, candidate chỉ current status. |
| P41 | Hồ sơ tự khai skills/experience/education/certifications/projects/languages/preferences; candidate-only, bounded validation/CAS, không ghi đè CV. Rỗng là chưa khai báo. |
| P42 | Published/Closed/Archived với version, derived Expired theo VN; Published→Closed, Closed/Expired→Archived. Không reopen. Transaction apply/close kể cả rubric locked; application pin public JD lúc nộp. |
| P50a | Administrator role riêng, default deny HR/candidate, local bootstrap không tự nâng role/account cũ; default không có CV permission. |
| P50b | UI/API paged tasks/errors/audit thật, redacted; CV access cần permission/reason/audit trước đọc bytes. Audit TTL90 ngày, không API sửa/xóa. |

Không thêm dependency, table/GSI, dịch vụ AWS hoặc IAM. Tăng metadata/application snapshot/audit; usage cloud chưa đo. Local-only không làm phí tài nguyên AWS đã tồn tại tự biến mất.

## Files và tích hợp

**Mới:** `backend/applications/history.mjs`, `backend/jobs/lifecycle.mjs`, `backend/administrator.mjs`, `backend/storage/paging.mjs`; tests application-history/application-history-api/professional-profile-api/job-lifecycle-api/administrator-api; React ProfessionalProfileEditor/JobLifecycleControl/AdministratorDashboard; administrator.css; ADR0010–0013, report và logs verification. Không xóa source runtime.

**Sửa:** backend api/profile/companies/index/storage/aws-store, shared job-eligibility và declaration; frontend model/api/main/TopBar/ProfilePage/CandidateWorkspace/RecruitingDashboard/adminApi, CSS profile/workspace; packaging thêm modules mới. Fixture concurrency api.test dùng đúng legacy state/history. Tài liệu contracts/security/architecture/overview/index/progress/changelog/testing cập nhật; PROJECT_SPEC gốc giữ nguyên.

## Data/API/security

- Fields additive: professionalProfile/Revision, lifecycleVersion/ChangedAt/By, application jobSnapshot/statusHistory, operator permissions[], audit event. Không backfill DB thật.
- `/api/profile/professional` owner-only. Lifecycle company scoped. `/api/admin/*` vẫn HR; `/api/administrator/*` riêng, default25/max100 records, cursor bounded. Chi tiết tại [API_DOCUMENTATION](API_DOCUMENTATION.md).
- Profile CAS giữ resume/default/version fields. Submission kiểm tra job trong transaction; upload loser dọn khi xác nhận chưa dùng.
- CV permission tách khỏi role. Audit lỗi thì không đọc CV. Audit không email/phone/fileName/source/notes/secrets. Không claim chống operator DB sửa trực tiếp.
- Job snapshot public-only; legacy thiếu snapshot có thông báo fallback JD hiện tại. Không phục hồi lịch sử đã mất.

## Kiểm chứng

| Lệnh/kiểm tra | Kết quả và nguồn |
|---|---|
| `npm.cmd test` |57 passed/0 fail/skip; [final log](verification/2026-11-29-phase5-test-final.txt). |
| `npm.cmd run build` |TypeScript/Vite/Brotli/gzip pass; [log](verification/2026-11-29-phase5-build-final.txt). |
| ATS targeted |4 passed; [log](verification/2026-11-29-phase5-ats-test.txt). Replay khác payload409 có trong final suite. |
| Profile/lifecycle |4 passed; [log](verification/2026-11-29-phase5-profile-lifecycle-test.txt). Ownership/role/bounds/stale/create race/preserve CV, date/close/archive/snapshot và close-apply cleanup. |
| Administrator |2 passed; [log](verification/2026-11-29-phase5-administrator-test.txt). Role isolation, bootstrap non-elevation, pagination/redaction/TTL, reason/origin/permission, audit failure blocks bytes; offline DynamoDB cursor contract. |
| Offline package |[Log](verification/2026-11-29-phase5-package-final.txt), không gọi AWS; [hash/import/docs](verification/2026-11-29-phase5-foundation-final.txt). |
| Browser |Synthetic server127.0.0.1:4179, isolated ignored `.local/phase5-browser-*`; profile save/reload, note/timeline/one-way controls; close/archive hides job; candidate retains JD snapshot/no HR note; operator errors/audit/no CV form by default. Console errors observed:0. |
| Responsive |390×844: profile/HR/detail/admin body375px, viewport390px, admin table internally scrolls.1280px profile form1216.8px within body1265px;1440×900 admin body1440px. Samples, không phải full-device/accessibility audit. |

Suite checkpoint đầu lỗi fixture reset status nhưng giữ terminal history; sửa fixture, giữ validation runtime. [Log lỗi](verification/2026-11-29-phase5-suite-checkpoint.txt) giữ để truy vết. Chưa có lint, automated browser E2E, pen test, live IAM/Lambda/Billing hay accuracy evaluation.

## Local và rollback

Ứng viên/HR tiếp tục `npm.cmd run demo` hoặc local setup cũ. Operator tùy chọn: cấu hình JD_OPERATOR_EMAIL/JD_OPERATOR_PASSWORD trong môi trường riêng rồi start; không đưa giá trị vào Git/chat. JD_OPERATOR_CV_READ=true chỉ cấp quyền lúc tạo mới; không sửa quyền operator cũ. Login thường vào `#quan-tri`. Không dùng tài khoản AWS để đăng nhập app.

Rollback code về Phase3 giữ dữ liệu thêm, không xóa CV/application/audit. Không backfill cloud. Trước rollout: review IAM ConditionCheckItem cho transaction mới, package/TTL/retention, secret provisioning, cost và phê duyệt mới.

## Còn lại

Phase5 Must-have hoàn tất local. P70a proposal/rehearsal phải ghi scoring/evaluation deferred, không giả bằng chứng. P70b rollout cần duyệt mới. Should-have DOCX/OCR, notifications/messages, cursor jobs/UI, lint/CI/CDN còn tách task; không tính vào nghiệm thu Phase5. Không claim production-ready hoàn toàn hoặc benchmark/chi phí cloud.
