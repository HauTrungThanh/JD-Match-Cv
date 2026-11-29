# ADR 0006 — Deadline eligibility ở server và UI

- Ngày: 29/11/2026.
- Trạng thái: Accepted, task F02 trong phạm vi refactor local đã duyệt.

Một policy trong shared/job-eligibility.mjs dùng ngày Asia/Ho_Chi_Minh. Hạn nộp bao gồm23:59:59.999 của ngày được chọn, kể cả input ISO offset. Thiếu hạn (legacy/null/empty) nghĩa chưa giới hạn; nonempty invalid chặn nhận hồ sơ, không tự đổi thành không giới hạn.

API nộp đơn kiểm tra trước upload và ngay trước write sau parsing/retry. Khi từ chối trả409, không tạo application, dọn file vừa upload. Mốc quyết định là ngay trước store write, không hứa timestamp commit của database phân tán. Rubric/version và ngày đăng không đổi.

Public job thêm applicationAvailability{accepting,reason} là snapshot không chứa rubric. Nhờ snapshot, ngày raw sai được ISO projection thành null vẫn không bị UI hiểu là chưa đặt hạn. UI giữ server rejection, tính lại snapshot open tại Vietnam midnight/focus và trước submit. Backend luôn quyết định cuối.

Tin hết hạn vẫn xem được để đối chiếu đơn cũ; recommendation loại expired/invalid. Chưa thêm lifecycle Draft/Closed trong F02; P23 sẽ mở rộng policy. Không migration/schema/index/cloud change. Rollback caller+utility+projection+type+package cùng nhau; không sửa dates của tin cũ.
