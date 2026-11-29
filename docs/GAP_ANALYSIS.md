# Phase 0 — gap analysis và repository tham chiếu

Audit tham chiếu lịch sử. Reconciliation Basic/Current/Intermediate/Master ngày30/11 tại [SYSTEM_AUDIT](SYSTEM_AUDIT.md); phạm vi và task mới tại PROJECT_SCOPE/ROADMAP. Không dùng missing flags cũ để phủ nhận những tính năng đã có trong báo cáo mới.

## Phạm vi kiểm chứng

- App baseline: `46b4cdc364d4c6ca5a45c35833592233874ee34b`.
- Reference: https://github.com/thaikhang113/cv_jd_mapping/tree/e0884cb10df481a6f9dd6bb440e2c9a56a4998de
- Bản clone chỉ đọc trong `.local/reference/cv_jd_mapping`, bị Git ignore; không cần thư mục này để build app.
- Đã đọc source: README/DEPLOYMENT, backend app services `cv_parser.py`, `jd_parser.py`, `matching.py`, `cv_worker.py`; routes `cvs.py`, `jobs.py`, `matches.py`, `applications.py`, phần admin; database/dependencies/main; tests matching/worker; Docker/compose, requirements, CI/deploy; frontend Routes, CreateJob, match utility và cấu trúc API/auth/report.
- Không chạy reference, không xác minh các URL deploy hay accuracy, không audit mọi dependency. Chưa thấy LICENSE/COPYING qua danh sách source; không sao chép code. Chỉ học thiết kế và viết độc lập.

## Reference làm gì và giới hạn thực tế

FastAPI + Motor/MongoDB, JWT/passlib, React/Vite/Axios/Router. CI pytest và frontend build; deployment cấu hình Azure App Service + Atlas + Vercel. Các cấu hình đó không chứng minh hệ thống đang hoạt động.

PDF dùng pdfplumber; DOCX python-docx; PDF rỗng text fallback PyMuPDF + Tesseract `vie+eng`. Docker có Tesseract và gói tiếng Việt. Parser dùng heading/regex và danh mục kỹ năng cố định. `present` hardcode 2026; experience không hợp nhất timeline chồng lấn và dữ liệu thiếu có thể thành 0. Không sao chép các quy tắc này như ground truth.

Hybrid score 40/20/30/10 dùng TF-IDF cosine theo từng cặp. JD không có required skills có thể nhận đủ điểm skill; relevant experience dùng total experience; style report có heuristic luôn đạt. Test kiểm tra output/heuristic, không chứng minh hiệu quả tuyển dụng. UI badge threshold và backend threshold còn khác nhau.

Upload CV trích text đồng bộ trước enqueue. Worker là coroutine trong web process, poll collection; matching tự chạy qua mọi job `open`, chưa thấy consent tương đương opt-in. Batch run kiểm tra chủ job nhưng đọc mọi CV đã xử lý; không nên kế thừa phạm vi dữ liệu này.

**Phát hiện tĩnh cần tránh:** `GET /api/matches/job/{job_id}` dùng get_current_user nhưng không thấy kiểm tra chủ job trước trả matching và thông tin CV. Chưa khai thác hay kiểm thử endpoint live. ATS reference cập nhật enum tùy ý, không đủ transition/history theo spec. JD có draft ở UI nhưng `status` payload mặc định `open`; chưa chứng minh backend bắt buộc duyệt Draft.

## So sánh và acceptance criteria

Trạng thái hiện tại đặt trong cột Current; task ID trỏ roadmap. Priority: M=Must-have, S=Should-have, N=Nice-to-have.

| Module / Feature | Current Implementation | Reference Implementation | Target Implementation | Missing Requirements | Priority | Technical Risk | Acceptance Criteria |
|---|---|---|---|---|---|---|---|
| Context/ADR | Requires Refactoring: docs rời rạc | README/deployment | Spec, docs map, ADR, progress | Resume protocol, evidence | M/P00 | Docs lệch code | Spec gốc giữ nguyên, tất cả task có AC và trạng thái |
| Auth/tenancy | Implemented cho candidate/HR | JWT, recruiter/admin | Giữ session, tenant isolation | Role admin riêng, audit | M/P50 | Privilege escalation | Cross-tenant CV/matches bị từ chối trong test |
| Candidate profile | Partially Implemented: basic + một PDF | Profile/CV riêng | Structured profile + CV versions | Education/projects/default CV | M/P20 | PII, migration | Owner CRUD/version/default, không xóa file đơn cũ |
| PDF parsing | Partially Implemented: evidence text | PDF/DOCX/OCR heuristics | Structured parser warnings | Persist source metadata/fields | M/P21 | Parser sai/timeout | Empty/scan/corrupt/vi/en có expected warnings |
| DOCX/OCR | Missing | python-docx/Tesseract | Adapter benchmark local trước | ZIP/page/resource limits | S/P22 | Native deps, chi phí | File độc hại/big bị chặn; quality/latency ghi rõ |
| JD pipeline/lifecycle | Missing: tạo và public ngay | Parse draft UI, open payload | Backend Draft/confirm/publish | Draft validation/job state | M/P23 | Tin nháp lộ công khai | Parser không tự publish; owner confirm có test |
| Deadline eligibility | Requires Refactoring | Open jobs | Dùng policy active/not expired | Apply/recommend guard | M/F02 | Legacy/null dates | Boundary Vietnam/test stale submit nhất quán |
| Taxonomy | Missing: exact label | Fixed skill sets | Versioned alias catalog | Multilingual aliases | M/P24 | False positives | Alias/boundary/ambiguity fixtures, no engine edits |
| HR score | Requires Refactoring: UI weighted sum | Backend hybrid | Backend rubric evaluation trước | Pure policy, version/evidence | M/F03 | Score đổi nghĩa | Parity fixtures + private-only contract |
| Hybrid matching | Missing | TF-IDF40/20/30/10 | Versioned research baseline | Unknown, related timeline, coverage | M/P30 | Score gây hiểu nhầm | Reproducible labeled split, null unknown, evidence |
| Recommendations | Requires Optimization: opt-in parse GET | Worker all open jobs | Consent + eligible cached results | Invalidation/version keys | M/P32 | Stale/tenant leak/cost | Off=no work; CV/JD change invalidates |
| Ranking/report | Partially Implemented: HR evidence/rank UI | Ranked reports 5 groups | Persisted matched versions | Public/private reports | M/P31 | Rubric leak | Candidate projection excludes internal weights/notes |
| ATS | Requires Refactoring: 4 steps duplicated | Enum arbitrary updates | Shared current policy, later 5+exceptions | History/migration plan | M/F01,P40 | Ended != hired | Matrix + ownership/CAS; later history atomic |
| Async | Partially Implemented: stream worker | asyncio/poll, BackgroundTasks | Durable processing tasks | Lease/backoff/recovery/outbox | M/P25 | Lost/duplicate tasks | Duplicate/fail/retry/deadletter tests |
| Data model | Requires Refactoring: JSON record | Mongo collections/indexes | DDB access patterns + local parity | CV/run/task/history keys | M/P10 | Item size/GSI cost | Version migration dry-run + rollback fixtures |
| API scale | Requires Optimization: all jobs fetched | Page/filter endpoints vary | Cursor/filter contracts | Indexes stable paging | S/P60 | GSI eventual reads | No duplicate/missing cursor entries under defined snapshot |
| Admin/audit | Missing: admin prefix is HR | Admin routes/pages | Distinct least privilege role | Account moderation/audit | M/P50 | Sensitive-data access | Separate RBAC + scoped views + audit tests |
| Messaging/notifications | Missing | Conversations/messages | Authorized threads and events | Delivery/read state | S/P51 | PII/event fanout | Only participants, retry dedupe, status notice |
| AWS/security | Partially Implemented in SAM | Azure/Atlas/Vercel | Keep SAM; optional input queue/CDN | Approval/cost/recovery gates | M/P70 | Public origin/paid resources | Test+cost+approval before any mutation |
| Evaluation | Missing labeled ground truth | Output unit tests | Versioned dataset/metrics | Human relevance labels | M/P33 | Fabricated accuracy | Script outputs actual metrics + limitations |
| CI/tooling | Partially Implemented: tests/build local | GitHub CI/deploy | Local gate, later non-deploy CI | Lint, security scan | S/P61 | Pipeline auto deploy | Independent lint/types/test/build, no AWS creds |
| Semantic model | Missing | Baseline lexical | Optional after benchmark | Embedding/license/cost review | N/P80 | Complexity with no benefit | Same split baseline comparison before opt-in |

## Giữ / cải tiến / bổ sung

Cập nhật sau Phase1: F01 shared workflow, F02 deadline eligibility và F03 backend rubric assessment đã tích hợp local. Bảng trên lưu kết quả audit baseline để đối chiếu; trạng thái nghiệm thu/push hiện hành ở PROGRESS, không suy ra toàn bộ ATS/matching đã hoàn thành từ ba task này.

Giữ UI, dates, session, company isolation, private projections, snapshot transaction và store adapters. Tách policy/score từng bước; cải tiến deadline, recommendations và xử lý lỗi. Bổ sung structured ingestion, lifecycle và evaluation sau contract/migration. Không thay DB hoặc thêm service chỉ để tăng số lượng dịch vụ.

## Kết luận IAM có căn cứ

Không xác nhận lỗi thiếu quyền transaction: Put/Update trong TransactWriteItems dùng quyền PutItem/UpdateItem mà template đã có. Không thêm action IAM `dynamodb:TransactWriteItems`. Nguồn: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis-iam.html
