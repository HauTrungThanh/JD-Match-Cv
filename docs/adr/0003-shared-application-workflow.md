# ADR 0003 — Một quy tắc chuyển trạng thái ứng tuyển

- Ngày: 29/11/2026.
- Trạng thái: Accepted.

## Bối cảnh

API và model UI khai báo trùng bốn nhãn. API và stepper tự so index riêng. Master Prompt đề xuất ATS mới nhưng đổi ngay sẽ làm mất nghĩa `Đã kết thúc` của đơn cũ.

## Quyết định

Nguồn chủ trong `shared/application-workflow.mjs`: danh sách bất biến và hàm phân loại transition. Giữ `Đã nộp → Đang xem xét → Mời phỏng vấn → Đã kết thúc`; giữ khả năng nhảy tới bước sau và gửi lại trạng thái hiện tại. API là nơi thực thi quyền và compare-and-swap; UI chỉ mở bước tiến theo cùng policy.

Đích không hợp lệ trả 400; lùi bước trả 409; trạng thái đang lưu không nhận diện trả 409 và không ghi. Same-state trả 200, không write. Không tự ép trạng thái lạ thành bước đầu.

## Tác động / phương án khác

Schema và response giữ nguyên. Thay đổi fail-closed chỉ ảnh hưởng dữ liệu trạng thái lỗi/không tương thích. ATS Applied/Shortlisted/Interviewing/Offered/Hired và lịch sử là task migration riêng; không tự ánh xạ `Đã kết thúc` thành Hired hay Rejected.

## Migration / rollback / nghiệm thu

Không migration cho task này. Caller backend, UI, type declaration và manifest đóng gói đổi cùng nhau. Rollback các file đó cùng nhau. Unit test toàn bộ ma trận 4×4, integration API quyền/CAS/idempotency và build phải qua. Chưa có E2E browser hoặc test AWS; xem PROGRESS cho kết quả thực tế.
