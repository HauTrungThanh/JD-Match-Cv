# ADR 0012 — Hồ sơ nghề nghiệp riêng và vòng đời tin tuyển dụng

- Ngày: 29/11/2026. Trạng thái: Accepted cho local; chưa rollout cloud.

## Quyết định

P41 thêm dữ liệu tự khai `professionalProfile` và `professionalProfileRevision` vào candidate-profile bằng CAS additive, giữ nguyên resume/defaultCvId và dữ liệu CV đã lưu. Chỉ ứng viên sở hữu được đọc/ghi; mọi trường tùy chọn, rỗng nghĩa chưa khai báo. API JSON vẫn giới hạn 24.000 ký tự. Không tự nhập đè từ parser hoặc dùng trường này để chấm/xếp hạng. HR không được đọc API profile này.

P42 giữ state lưu `Published`, `Closed`, `Archived`; `Expired` được suy ra từ deadline theo giờ Việt Nam, không cần worker hay ghi ngày mới. Legacy thiếu state là Published. Tin Published có thể đóng; tin Published đã hết hạn hoặc Closed có thể lưu trữ. Không mở lại/ngầm gia hạn; tin mới cần xác nhận xuất bản như hiện tại. `lifecycleVersion` CAS tăng sau mỗi thao tác, publishedAt không đổi. State lạ fail closed.

Nộp hồ sơ luôn kiểm tra job trong transaction kể cả rubric đã khóa để tránh đóng tin đồng thời vẫn nhận đơn. Application mới giữ `jobSnapshot` từ public projection tại lúc nộp, không chứa rubric/owner/file keys. Candidate đọc snapshot qua API application hiện có, kể cả job đã Archived. Legacy không có snapshot giữ fallback JD hiện tại và UI ghi rõ không phải bản đã lưu lúc nộp; không bịa snapshot lịch sử.

## Tác động, di trú và rollback

Không backfill DB thật; field additive, không thêm table/index/dependency/IAM. Tăng kích thước application theo public JD nhỏ đã bounded; transaction thay create-only cho application khi rubric đã khóa. Chi phí AWS chưa đo; không có AWS calls trong task. Rollback code giữ dữ liệu đã thêm; trước rollout cloud cần package/IAM verification, dự toán và phê duyệt mới. Không xóa dữ liệu CV hoặc sửa trạng thái application.
