# Durable document processing — local

ADR0009, Phase3. Local CV/JD source ingestion đã dùng task thật; cloud compatibility mode chưa đổi.

```mermaid
sequenceDiagram
  participant B as Browser
  participant A as Local API
  participant S as Private files + SQLite
  participant W as Worker process
  participant T as Parser thread
  B->>A: Upload validated PDF / JD text
  A->>S: Store source
  A->>S: Transaction document + ProcessingTask + quota/profile
  A-->>B: 201, Pending + taskId
  loop Poll durable queue, bounded pages
    W->>S: Page tasks, primary reread, CAS claim lease
    W->>T: Source hash/version checked; parse
    T-->>W: Structured fields / safe error
    W->>S: Private result file
    W->>S: Atomic task Completed + JD draft suggestions
  end
  B->>A: GET library / draft / task status
  A-->>B: Actual state, owner-scoped projection
```

## Invariants và giới hạn

- Task identity = SHA-256 của type/owner/company/document/sourceHash/sourceType/parser/taxonomy/policy versions. Không chứa tên/email/raw text trong task. `sourceKey` chỉ private storage reference; API không trả reference/hash/token/history/result.
- Task rows là durable queue/outbox local. Commit document và task cùng transaction; notify thất bại không rollback công việc đã commit. Không có external broker/SQS mới ở phase này.
- State `Pending → Processing → Completed`; retryable error trở lại Pending với backoff1s/2s; hết3 attempts hoặc lỗi permanent chuyển Failed/deadLetter=true. Đây là dead-letter trạng thái local, không gọi là SQS DLQ.
- Claim CAS, lease45s, fencing token từng attempt; expired worker không finalize. Worker chết sau ghi output vẫn được reclaim sau lease; stale output giữ riêng, không tự xóa khi outcome chưa rõ.
- Queue mỗi page25, max100; sequential default1 parser/worker process. Cursor đi hết queue rồi lặp; completed rows vẫn được đọc lại theo pages. Chưa tối ưu active-task index hoặc retention, không tuyên bố queue scale cloud.
- Parser worker thread timeout15s, V8 old heap128MB/young32MB/stack4MB. Đây không phải giới hạn tổng RSS/native memory hay sandbox chống malware. PDF3MiB/40pages/120000chars; result1.5MiB. Phase7 sourceType thêm docx với bounded ZIP/XML và lỗi permanent riêng theo ADR0015. Chưa OCR.
- Source CVVersion không đổi. Dynamic state/parser/result đọc từ ProcessingTask. JD revision tăng khi parse hoàn thành; save/publish bị409 trước Completed. Kết quả parse không tự publish, không tạo rubric.
- HR nhập tay/lưu nháp dùng `manualFields` whitelist: lưu fields đã nhập và bounded text source ngay, không chờ worker và không bị suggestions ghi đè. Xác nhận publish vẫn bắt buộc.
- Source data legacy, parser v1/v2 đã hoàn thành không tự reparse. Rollback/drain phải giữ task/source/output; version không còn khả dụng thất bại rõ ràng.

## Chạy và phục hồi

`npm.cmd start` / `npm.cmd run demo` mở local API và worker process riêng. HTTP kết thúc không dừng processing. Server khởi động lại sẽ poll task đã commit; Windows shutdown/process failure có thể làm lease hết hạn trước retry. Nếu worker chết ngoài dự kiến, task còn trong DB; khởi động lại hoặc chạy worker riêng.

Để kiểm tra pending/recovery có kiểm soát:

```powershell
node backend/index.mjs --data .local/synthetic-processing --port 4193 --no-worker
npm.cmd run worker:local -- --data .local/synthetic-processing
```

Worker `--once` chỉ xử lý một page, không có nghĩa drain mọi task/retry tương lai. Luôn dùng cùng đường dẫn data với server. Không dùng worker local với AWS store. Ctrl+C worker dừng sau attempt hiện tại; task đang treo được reclaim sau lease. Logs chỉ counts và safe error code, không forward parser stdout/stderr có thể chứa nội dung tài liệu.

## Reconciler và những phần chưa làm

Polling durable rows chính là reconciler local cho mất notify, Pending, lease hết hạn và worker restart. Retry hết giới hạn giữ Failed/deadLetter để audit sau; chưa có operator retry UI trước Phase5. History lưu tối đa3 output intents; output mồ côi/unknown upload outcomes được giữ, chưa có tự động purge hoặc cleanup bằng chứng ownership. Không xóa file theo suy đoán.

Legacy application rubric review và recommendation extraction vẫn là pipeline riêng (local synchronous, cloud review worker cũ). Không thay thuật toán này thành hybrid; fit scoring/ranking deferred ADR0010. DOCX application từ Phase7 luôn manual/unscored, không tạo pending review cho worker cũ. AWS queue/event source/IAM/concurrency/pricing/rollout cần đề xuất và duyệt mới.
