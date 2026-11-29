# ADR0016 — Thông báo trong ứng dụng và trao đổi theo đơn

Ngày29/11/2026. Accepted local, không gửi email hoặc bật dịch vụ AWS mới.

## Quyết định

P51a: trạng thái ATS và thông báo cho chính ứng viên được ghi trong cùng conditional transaction. Không dùng gửi email/outbox vì đích nhận chính là database của ứng dụng; lỗi trước commit không ghi cả hai, lỗi mất response được retry bằng requestId lịch sử. Settings candidate-only, bật thông báo trạng thái mặc định, revision/CAS. Transaction kiểm tra settings để opt-out không bị ghi đè bởi request đồng thời. Không đưa ghi chú HR, rubric, score hoặc đường dẫn CV vào inbox.

Inbox riêng mỗi account là ring tối đa100 thông báo, sequence tăng dần; pagination20 với cursor before-sequence/account scope. Giới hạn lưu được công bố trên UI. Chấp nhận contention theo ứng viên để có thứ tự nhất quán trên index AWS hiện tại không có sort key. Retry CAS tối đa3, không vòng lặp vô hạn. Không claim thiết kế này đạt tải cloud lớn.

P51b: thread thuộc application, ứng viên sở hữu đơn và HR có quyền công ty/job hiện tại. Administrator không mặc nhiên tham gia. Mỗi request kiểm tra lại quyền; write của HR kiểm tra company/job snapshot trong transaction để chặn race thu hồi quyền. Không có inbox tìm người hoặc nhắn tin ngoài đơn.

Thread metadata CAS cấp sequence; chunk20 tin, tối đa1000 tin/đơn, text2000 ký tự/8000bytes, không attachment hoặc HTML rendering. Dedup record theo application/actor/requestId và chunk/thread cùng transaction. Retry giống nội dung trả lại đúng message; reuse khác nội dung409. Cursor gắn application và boundary, đọc tối đa1 chunk, newest chunk trước nhưng mỗi chunk trình bày thời gian tăng dần. Read receipt riêng từng account, chỉ tăng tới sequence đã tồn tại; GET không đánh dấu đã đọc.

## Phương án khác và tác động

Email/SES, WebSocket và GSI có sort key hoãn: cần delivery/retry/retention/cost/cloud gate riêng. Quét toàn bộ messages rồi sort không chọn vì đọc không có bound. Một record chứa mọi tin không chọn vì giới hạn240KiB. Inbox ring có write amplification nhỏ nhưng không tăng vô hạn. Lưu nội dung trao đổi private, no-store, giới hạn tốc độ, không log body.

Schema additive: notification-settings, notification-inbox, conversation, conversation-chunk, message-request và conversation-read. Không backfill trạng thái cũ hoặc suy diễn tin nhắn đã đọc. Rollback giữ records để export bằng reader tương thích; code cũ bỏ qua keys mới, không xóa dữ liệu. API/SQL/DynamoDB adapter dùng transaction hiện tại; template/IAM giữ nguyên. Cloud role ConditionCheckItem và cost review vẫn là gate tại CLOUD_READINESS. Bằng chứng task ghi tại PROGRESS/PHASE_8_REPORT sau chạy thật.
