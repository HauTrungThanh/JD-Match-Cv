# ADR 0008 — CV bất biến và JD nháp có xác nhận

- Ngày: 29/11/2026. Trạng thái: Accepted cho triển khai local; cloud chưa duyệt.
- Kế thừa ADR0002, cụ thể hóa phần ingestion của ADR0004.

## Quyết định

CV có bản ghi đầu `cv:<id>` (scope `cvs:<candidateId>`) và phiên bản bất biến `cv-version:<id>` (scope `cv-versions:<cvId>`). `schemaVersion=2`, revision CAS, default pointer trong candidate-profile. File PDF và JSON parsing ở private object store, metadata inline giới hạn 240KiB, PDF 3MiB; raw text không lặp trong DynamoDB/GSI ALL. Đơn ứng tuyển pin CV version và giữ bản PDF riêng theo luồng hiện tại, tránh mất bản đã nộp khi CV thay đổi/xóa. Xóa CV là tombstone, không tự xóa phiên bản đã tham chiếu. Không hứa hard delete PII; purge theo retention cần thiết kế/duyệt riêng. UI phải nói rõ.

JD nhập text/PDF tạo draft riêng theo tenant; parser chỉ gợi ý. Publish cần recruiter xác nhận đúng revision và biểu mẫu hợp lệ. Không cho parser tự sinh rubric riêng hoặc tự publish. Giữ cơ chế HR nhập tay như xác nhận trực tiếp có chủ đích; draft parsing phải dùng endpoint publish riêng. Không biến legacy published jobs thành Draft.

## Transaction và migration

Thêm `transact` 1..25 operations có CAS/create/check/delete cho adapters đang dùng, không thêm table/GSI. SQLite BEGIN IMMEDIATE; DynamoDB TransactWriteItems dùng underlying item IAM actions (bao gồm ConditionCheckItem nếu sau này cloud dùng check). Không đổi IAM hiện tại. AWS contract builder chỉ kiểm thử offline, chưa chứng minh quyền runtime cloud.

Legacy profile CV có projection ID ổn định từ owner/fileKey. Reader không ghi. Planner additive tạo CV/version/default, bảo toàn resume và fields khác; rollback CAS chỉ khi chưa có thay đổi sau migration. Migration không đụng file, không backfill database thật/cloud; fixtures kiểm chứng dry-run/idempotence/rollback. Hành động chỉnh CV legacy được materialize có điều kiện. Rollback app cần giữ version rows, không chạy cleanup file cũ.

## Đánh đổi / chi phí

Giữ nhiều phiên bản tăng private storage so với thay file; transaction nhiều item tăng usage nếu triển khai AWS. Chưa có phép đo hay dự toán USD cho rollout này. Có giới hạn số CV/versions và kích thước; phase cloud phải lập usage/pricing/test trước xin duyệt. Không chọn vector DB/OCR/LLM ở task này. Structured parser heuristic có evidence/warnings, thiếu thông tin=null, không suy diễn thuộc tính nhạy cảm.
