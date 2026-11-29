# ADR 0011 — Lịch sử trạng thái application append-only

- Ngày: 29/11/2026.
- Trạng thái: Accepted cho code local; chưa rollout cloud.

## Bối cảnh

Application đang lưu trạng thái hiện tại và cho HR chuyển tiến theo policy chung. Không có lịch sử ai đổi trạng thái, lúc nào hoặc ghi chú nào đi cùng bước đó. Candidate chỉ cần thấy trạng thái hiện tại; ghi chú nội bộ không được lộ.

## Quyết định

Giữ tên và thứ tự trạng thái hiện tại. Khi nộp đơn, ghi event `Đã nộp`; khi HR tiến trạng thái, append event chứa `previousStatus`, `newStatus`, actor ID/name/role, thời gian UTC, note tối đa500 ký tự và request ID. Trạng thái hiện tại và history cùng một record update CAS; request retry không append lần hai. Không hỗ trợ lùi trạng thái. Note và history chỉ xuất hiện trong HR API sau company/job ownership check; candidate/public response giữ projection hiện tại.

Để không thêm table/GSI, history nhỏ nằm cùng application record; transition count bị giới hạn bởi workflow một chiều. Nếu workflow sau này mở rộng nhiều lần đổi trạng thái, review lại item-size/access pattern trước khi đổi.

## Legacy và khôi phục

Planner chỉ tạo dry-run operations và inverse CAS rollback. `Đã nộp` có thể dùng actor/time đã biết. Trạng thái trung gian chỉ có snapshot incomplete nếu không còn event; không bịa người đổi, ngày hay bước cũ. `Đã kết thúc` legacy mơ hồ được giữ nguyên và đánh dấu needs-review. Planner không chạy trên database hiện hữu; API chỉ bổ sung snapshot khi một transition hợp lệ được người HR yêu cầu.

Rollback giữ nguyên current status và dùng CAS; không xóa application hoặc PDF. Runtime rollback dừng ở commit cũ; history đã ghi được giữ nguyên.

## Tác động

Không thêm dependency, table/index/IAM/S3 access hay AWS resource. Tăng kích thước item vài event nhỏ. Build/test local kiểm chứng; không phải xác minh AWS hoặc production migration.
