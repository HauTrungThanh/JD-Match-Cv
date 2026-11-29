# ADR0021 — Main là checkpoint bàn giao, giữ Basic riêng

Ngày30/11/2026, Asia/Ho_Chi_Minh. Accepted theo yêu cầu trực tiếp: “push lại trên git đầy đủ … push vào main luôn … đưa code cho bạn”. Quyết định này thay phần giữ main bất biến tại ADR0019/AGENTS cho đúng lần bàn giao hiện tại; không mở quyền push/deploy vô thời hạn.

## Quyết định

- Basic cũ giữ đúng SHA `46b4cdc364d4c6ca5a45c35833592233874ee34b` tại `backup/basic-before-intermediate`, bảo toàn trên local và remote khi xuất bản.
- Commit các thay đổi R54/R55 đã kiểm tra, đưa toàn bộ lịch sử Intermediate đến checkpoint hiện tại vào main bằng fast-forward khi main vẫn là tổ tiên. Không squash, reset, rebase, force push hoặc xóa các nhánh phase.
- Đọc lại remote trước khi push; nếu có thay đổi từ người khác thì đối chiếu trước, không ghi đè. Xác minh remote main/backup SHA sau khi push. CI non-deploy thêm trigger main, quyền contents:read giữ nguyên.
- README hướng dẫn người nhận clone main, cài dependencies bằng lockfile, chạy demo tự tạo dữ liệu giả tại máy mình. Không chuyển database, CV thật, cache AWS, access files hoặc credentials.
- Không sửa AWS hoặc giả định code cloud đã đồng bộ. R54/R55 chưa deploy; chỉ bản rollout ghi trong AWS_ROLLOUT_2026-11-30 đã kiểm chứng phạm vi public canary.

## Phạm vi và rollback

Đây là checkpoint làm việc để bàn giao; gaps Intermediate/matching engine mới/cloud end-to-end còn trong PROGRESS và PROJECT_SCOPE. Không gọi toàn bộ7phase hoàn thành vì main được cập nhật.

Không migration dữ liệu hay service mới. Muốn xem Basic, clone/checkout nhánh backup riêng. Nếu cần hoàn tác main sau bàn giao, tạo revert commit có review/phê duyệt, giữ lịch sử; không force push main về SHA cũ. Những trạng thái “main giữ nguyên/chưa push” ở evidence trước đây tiếp tục là ghi nhận lịch sử, được ADR này thay về chính sách hiện tại.
