# JD Match CV — tổng quan và audit Phase 0

**Audit lịch sử trước Intermediate V2.** Hiện trạng đã đối chiếu lại tại [SYSTEM_AUDIT](SYSTEM_AUDIT.md), phạm vi tại [PROJECT_SCOPE](PROJECT_SCOPE.md). Đọc nguồn mới để biết DOCX/communication/cursor/quality gates đã có và những phần còn thiếu. Basic/main giữ backup46b4cdc; Master là Future.

Ngày audit: 29/11/2026. Code gốc `46b4cdc`; reference `e0884cb`. Đây là rà soát mã nguồn và kiểm thử local, không phải chứng nhận production hay kiểm thử bảo mật độc lập.

## As-Is

Nền tảng tuyển dụng tiếng Việt: khách xem tin/công ty; ứng viên đăng ký, tải PDF và nộp đơn; HR cùng công ty quản lý tin, tiêu chí riêng và trạng thái ứng tuyển. PDF có văn bản được đối chiếu từ khóa có trích dẫn; scan/chất lượng kém cần HR xem thủ công. Quyết định tuyển dụng thuộc HR.

Phase3 đã push lên nhánh riêng. Phase5 thêm ATS history, structured profile, job lifecycle và Administrator local; nghiệm thu/push/ref tại PROGRESS. Hybrid fit score/ranking mới deferred theo ADR0010. Existing HR rubric behavior is unchanged.

| Lớp | Mã nguồn / công nghệ |
|---|---|
| UI | React 19, TypeScript 5.7, Vite 6, lucide-react, CSS tokens xanh lá; `frontend/src/features/*` |
| Navigation | Hash routes trong `frontend/src/main.tsx`, HR lazy import; chưa dùng React Router |
| API | Node.js >=22.13 ESM, native Request/Response, `backend/api.mjs` cùng companies/profile/public-job |
| Local | `node:sqlite`, records JSON + scope/secondary indexes, private files; `backend/storage/local-store.mjs` |
| AWS adapter | AWS SDK v3, DynamoDB single table, S3; `backend/storage/aws-store.mjs` |
| Intelligence | `unpdf`, heuristic evidence trong `backend/matching/score.mjs`; chưa có trained model |
| Async | `backend/review-worker.mjs`, template Streams → worker, SQS failure destination |
| Tests/build | Node test runner, TypeScript check qua build, Vite + compression; chưa có lint/CI của repo này |

## Chức năng đang có cần giữ

- Cookie session opaque, scrypt, reset password, rate limits và quyền company membership.
- Ba role `candidate` / `recruiter` / `administrator`; nhiều HR một công ty. `/api/admin/*` vẫn HR; operator riêng tại `/api/administrator/*`, không tự kế thừa quyền HR/CV.
- Job public projection không trả tiêu chí nội bộ. Ứng viên chỉ xem đơn của mình; HR chỉ tin và CV thuộc công ty có quyền.
- `publishedAt` do server tạo, giữ khi sửa tiêu chí; deadline ISO theo ngày Việt Nam; card/detail dùng chung dữ liệu và date utility.
- Khóa rubric bằng transaction khi nhận đơn đầu tiên; application ID xác định chống nộp trùng và lưu criteria version/snapshot khi async.
- ATS một chiều bốn trạng thái; cùng bước idempotent, cho phép nhảy bước tiến. Phase5 append-only history/note private HR, không bịa legacy event đã mất.
- Recommendation opt-in mặc định tắt; dùng CV mặc định và JD công khai. Phase2 có nhiều CV/immutable versions, private preview/structured data và lựa chọn bản khi ứng tuyển.
- Phase2 text/PDF JD tạo Draft riêng tenant; HR lưu/kiểm tra/confirm exact revision rồi transaction publish. Nhập tay cũng cần xác nhận; giữ ngày đăng.
- Demo 54 tin, 8 công ty giả; không phải dữ liệu thị trường hoặc ground truth ML.

## Giới hạn và nợ kỹ thuật đã thấy trong source

1. `api.mjs` gom auth/jobs/applications; Phase1/F01 đã dùng chung workflow policy backend/UI.
2. Phase1/F03 đưa weighted rubric score/required counts/component points về backend pure domain và private API; chưa persist MatchingResult/Run theo chuẩn hybrid.
3. Recommendation GET vẫn tải/parse lại CV, đọc toàn bộ jobs và chưa cache. Phase1/F02 đã loại deadline expired/invalid và chặn nộp đơn ở server/UI.
4. Jobs API trả tất cả; pagination/filter phía client, GSI adapter tự đọc hết pages. Chưa đủ bằng chứng phục vụ hàng nghìn người đồng thời.
5. PDF-only tối đa3MiB/40pages/120000chars; local versioned taxonomy + structured evidence, durable task, isolated parser worker, lease/retry/recovery; chưa DOCX/OCR, parser corpus benchmark, native RSS/malware sandbox.
6. Phase5 có Closed/Archived CAS, derived Expired, public JD application snapshot và Administrator metadata/error/audit UI. Messaging/notifications còn theo roadmap. Operator CV read cần quyền riêng và durable audit.
7. Existing AWS stream có retry/CAS cho application rubric. Document worker Phase3 chỉ local; AWS adapters/template/permissions unchanged, không cloud test/benchmark.
8. Local test không xác minh IAM, stream delivery, queue retention hay billing. Alarm trong template chưa có SNS action để gửi thông báo.

## Đích dài hạn

Intelligent Recruitment Platform có ingestion có cấu trúc, matching giải thích được, dataset đánh giá và ATS truy vết. Giữ stack, bổ sung theo [roadmap](REFACTORING_PLAN.md). Không tuyên bố tính năng planned đã hoàn thành. Không tự chuyển sang Azure/MongoDB vì reference dùng chúng.

## Phạm vi bằng chứng

Đã đọc các module runtime chính, UI candidate/recruiter/profile/auth, storage, tests, scripts/IaC và reference files liệt kê trong GAP_ANALYSIS. Các pha sau chạy unit/API regression, build, package local và browser manual theo từng báo cáo. Không chạy Python reference, deploy reference, benchmark mô hình hoặc kiểm tra AWS live. Các kết quả local có nguồn tại [PROGRESS.md](PROGRESS.md).
