# ADR 0019 — Intermediate V2, main backup và audit local

- Ngày30/11/2026. Trạng thái: Accepted cho phạm vi/audit; algorithm mới, ATS/schema migration và cloud rollout vẫn Proposed.
- Nguồn: hai tài liệu V2 do người dùng cung cấp, lưu đầy đủ trong [INTERMEDIATE_SPEC_V2](../INTERMEDIATE_SPEC_V2.md); người dùng xác nhận main chính là Basic backup.

## Quyết định

1. `main@46b4cdc` giữ bất biến; nhánh Intermediate kế thừa current `287ba94`, không rollback về Basic, không xóa nhánh lịch sử. Trước code đã tạo Git bundle và copy9Markdown chưa commit, SHA256 copy khớp. Không backup CV/credentials vào Git.
2. V2 là yêu cầu nghiệm thu hiện tại; Master spec và NLP/ML/semantic giữ Future. Rule-based matching/report/ranking/recommendation được yêu cầu ở P0 V2, chưa triển khai mới trong Phase0. Phần trì hoãn toàn bộ rule matching tại ADR0010/0018 bị thay thế về phạm vi bởi yêu cầu V2; vẫn giữ privacy, unknown/evidence và HR chủ động quyết định. Không sửa lịch sử để gọi deferred cũ là đã xong.
3. Tiếp tục SQLite local và đề xuất DynamoDB cloud làm một database nghiệp vụ cho mỗi môi trường, S3 lưu file riêng tư. Chứng minh local persistence bằng4tiến trình; cloud runtime/redeploy chưa kiểm chứng. Không thêm MongoDB/RDS.
4. Roadmap mới0–7 và task con tại ROADMAP; báo cáo phase cũ giữ làm evidence lịch sử. Không tạo thêm phase tổng thể để chứa DOCX/chat/search.
5. Giữ ATS4status đang persist. V2 muốn7status/withdrawal phải có mapping, các trường hợp ended mơ hồ, backup/rollback và xác nhận trước migration.
6. Giữ AWS core và nhánh async hiện có; không thêm service chỉ để tăng độ phức tạp. Mọi cloud changes cần kiểm thử/dự toán/approval mới; chỉ đọc SHA GitHub main trong audit.
7. Sửa nhỏ request JSON timeout35s (API Lambda30s), malformed JSON/network error và CI nhánh mới. Không retry ghi khi có thể server đã commit; thao tác cancel không bị đổi thành timeout. File-download raw fetch của operator nằm ngoài helper JSON, ghi gap riêng.
8. Sửa nhóm nút header HR bị cắt trên mobile bằng CSS breakpoint hiện có; không đổi navigation hoặc design tokens. Ảnh trước/sau và bounds từng nút ở4viewport lưu trong audit; root overflow check riêng lẻ đã không bắt được lỗi clipping này.

## Lựa chọn và tác động

Rollback toàn bộ về Basic làm mất CV versions/ATS/communication đã hoạt động nên không chọn. Đổi framework/database hoặc triển khai toàn bộ service Master tăng effort không có bằng chứng nhu cầu. Giữ CSS xanh/tokens, học cấu trúc/interaction từ style.css; source gốc có font/màu/fixed-layout lỗi nên không import trực tiếp.

Không thay schema/API response nghiệp vụ/IAM/template, không backfill/cloud cost mới. JSON successful malformed hiện báo lỗi thay vì null; `/session` JSON null thật vẫn hợp lệ. Request timeout có thể xảy ra sau server đã lưu; UI hướng kiểm tra kết quả trước thử lại. Không đảm bảo raw file-download timeout trong task này.

## Migration/rollback và bằng chứng

Không migration dữ liệu. Rollback helper/CSS bằng commit đảo đổi api.ts/shared/http-json, public.css và workflow filter, không chạm main/database. Preserve checkpoint bundle/docs; khôi phục vào checkout riêng nếu cần, không reset hard working tree.

Baseline70/final75tests,5HTTP tests, persistence4process và browser samples tại [SYSTEM_AUDIT](../SYSTEM_AUDIT.md). Không dùng kết quả này thay cloud load/Billing/model accuracy.
