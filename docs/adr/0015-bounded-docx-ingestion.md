# ADR0015 — DOCX text-only, bounded và giữ nguyên file

- Ngày29/11/2026. Accepted local; chưa cloud rollout.

CV library/JD draft tiếp nhận PDF hoặc DOCX tối đa3MiB. DOCX chỉ ZIP store/deflate, tối đa256 entries/12MiB expanded/8MiB mỗi entry/XML2MiB/ratio200; từ chối path traversal, encrypted/split/ZIP64, symlink, macro, embedded object, duplicate/overlap, CRC lỗi. Không giải nén ra filesystem, không fetch liên kết ngoài. XML dùng `saxes` (ISC; dependency xmlchars MIT), chặn DTD và bound depth/nodes/text. Parser worker giữ timeout/memory limits hiện tại. Unsupported/failed không suy diễn dữ liệu thiếu thành0.

Chỉ đọc Word body text, paragraph/table/tab/explicit page break; bỏ deleted text/field instruction. Không render DOCX, OCR, ảnh/chart/header/footer hoặc nội dung nhúng. `docx-text-v1`, sourceType và warning logical pages/text-only ghi provenance; page không phải số trang Word render. Không gọi mô hình hoặc mở rộng matching. Application DOCX lưu để HR đọc thủ công, unscored/manual ngay cả khi legacy review async bật; không gửi DOCX sang scorer PDF.

Thêm sourceType optional trên CV version/draft/application; dữ liệu cũ suy từ filename, PDF giữ đường đọc cũ. Immutable versions/pinned submission/ownership/CAS không đổi. File response chọn MIME đúng, no-store/nosniff, DOCX attachment; operator vẫn cần permission và audit trước đọc bytes. Không có migration dữ liệu thật. Rollback: giữ files/metadata, code cũ không hỗ trợ DOCX nên phải chặn upload mới và giữ download/export bằng reader tương thích trước revert; không đổi đuôi file hay xóa dữ liệu.

Một runtime XML dependency có lý do vì regex không đủ cho XML/namespace/DTD safety. Không thêm ZIP/OCR package hoặc AWS service. CPU/size tăng có bound nhưng chưa đo Lambda; cloud cần approval và cost review lại. OCR benchmark P22b là task khác, cần corpus/runtime/license và số đo thật trước tích hợp.
