# ADR 0009 — Taxonomy và durable processing local

Ngày 29/11/2026. Accepted cho local. Kế thừa ADR0008; cloud chưa duyệt.

## Quyết định

Catalog kỹ năng versioned tách khỏi engine; aliases có Unicode word boundaries, longest-match, từ ngắn mơ hồ giữ unknown. Structured parser v2 thêm canonical skills/evidence, không sửa dữ liệu parser v1 hay rubric hiện tại. Required/preferred riêng, không suy ra kỹ năng từ chức danh.

ProcessingTask lưu cùng database qua conditional transactions. Local queue dùng task rows làm durable outbox; notify chỉ là hint, polling/reconciler vẫn phục hồi nếu mất enqueue. Lease có fencing token, bounded attempts/backoff/dead-letter state, kết quả immutable theo attempt; CAS chặn stale worker. CV source version bất biến, trạng thái và parsed result lấy từ task. JD không chỉnh/publish trước Completed; hoàn thành parse cùng cập nhật nháp bằng transaction.

HTTP local chỉ validate/store/create task. Worker local chạy riêng, PDF parser trong worker thread có timeout và memory bound; không phụ thuộc HTTP lifetime. SQLite queue pages có bound, primary reread trước claim; worker concurrency mặc định1. Cloud tiếp tục compatibility synchronous ingestion, không bật task producer khi chưa có worker được duyệt.

## Migration / rollback / tác động

Additive task records, không backfill user DB. CV/JD cũ vẫn đọc đồng bộ như trước; không tự reparse. Rollback code cần drain task trước, giữ task/output/source; không xóa DB. Local task worker không dùng AWS SDK hay paid APIs. Future AWS queue/index/IAM/cost và activation cần proposal riêng. Không thêm service chỉ để tăng độ phức tạp. Retention/purge và general application screening integration tách task sau, không hứa hard delete/orphan object cleanup.
