# ADR 0004 — Structured ingestion và matching có phiên bản

- Ngày: 29/11/2026.
- Trạng thái: Proposed; chưa tạo schema, queue hay mô hình mới.

## Bối cảnh

Hiện tại review dựa trên nhãn tiêu chí, score HR tính trong UI; recommendation parse lại PDF mỗi GET. Chưa có corpus gán nhãn để chứng minh embedding/LLM hiệu quả hơn.

## Đề xuất

Tạo CVVersion/ParsedDocument/ProcessingTask, taxonomy có phiên bản và JD Draft phải xác nhận. Public-JD matching tách biệt private-rubric screening. Baseline nghiên cứu skill40/experience20/TF-IDF30/location10 phải có evidence, coverage và unknown, không mặc định là trọng số tối ưu. Cấu hình + parser/taxonomy/dataset version phải truy vết được.

Giữ stream worker hiện tại đến khi task ingestion cần durable queue tổng quát. Khi đó đánh giá SQS input + DLQ và outbox/reconciler để xử lý khoảng trống DB-write/enqueue; không gọi SQS failure destination hiện có là input queue.

## Tác động và điều kiện chấp thuận

Cần access-pattern review, item-size/retention policy, contract version và dual-read migration cho dữ liệu cũ. OCR tiếng Việt cần benchmark ngôn ngữ và chi phí; chưa chọn Textract/Fargate. Không thêm paid API hoặc model mặc định. Chỉ chọn sau dữ liệu, thử local và đánh giá regression; cloud phải được duyệt riêng.

## Rollback

Feature flag mặc định tắt; không ghi đè review cũ. Chỉ chuyển reader sau backfill có kiểm chứng; giữ bản raw/source riêng tư và version gốc trong retention đã thỏa thuận. Thiết kế chi tiết và thử recovery là prerequisite, chưa được coi đã hoàn thành.
