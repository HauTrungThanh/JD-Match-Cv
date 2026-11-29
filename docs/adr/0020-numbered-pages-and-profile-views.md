# ADR0020 — Tổng trang việc làm và hồ sơ có chế độ xem

Ngày 30/11/2026. Accepted local theo yêu cầu trực tiếp và xác nhận của người dùng: cả ứng viên và HR mở hồ sơ ở chế độ xem; chỉ ứng viên sửa hồ sơ của mình. Không cấp quyền triển khai AWS.

## Quyết định và tác động

- Bổ sung phân trang số ở SQLite local: COUNT và LIMIT/OFFSET với cùng bộ lọc trong một read transaction; chỉ trả tối đa10JD, tổng kết quả và tổng trang. Cursor API hiện có giữ nguyên. Capability additive báo hỗ trợ tổng trang; frontend dùng số trang khi có hỗ trợ, AWS legacy giữ nguyên. Không tải toàn catalogue để bịa tổng trang hoặc duyệt tuần tự mọi cursor khi nhấn trang cuối.
- Thay một phần quyết định UX tại ADR0017: người dùng ưu tiên thấy và nhảy trang cuối. COUNT chính xác và deep OFFSET có thể quét nhiều rows trong SQLite; đây là đánh đổi local đã nêu, không giữ tuyên bố mọi request mới chỉ đánh giá50rows. Không sửa GSI, dùng Scan DynamoDB hoặc nhận đã tối ưu tải cloud. Cloud paging/count cần thiết kế và phê duyệt riêng.
- Trang cá nhân mặc định xem thông tin đã lưu. Nút Chỉnh sửa thông tin mở form, thư viện CV và cài đặt riêng. Hủy bỏ form chưa lưu không ghi API; các phần có nút lưu riêng tiếp tục lưu độc lập, không hứa transaction chung.
- HR mở route hồ sơ gắn application ID từ khu vực xét tuyển. GET mới bắt buộc recruiter và `ownedApplication` hiện có; thiếu/sai quyền404, candidate không truy cập API HR. Chỉ trả tên lúc nộp, hồ sơ nghề nghiệp allowlist hiện tại và metadata CV đã nộp. Không trả account email/phone, thư viện/default CV, file keys, cài đặt, rubric/note hoặc quyền sửa.
- CV HR tải bằng endpoint của đơn hiện tại, giữ immutable pin; không thay bằng CV mặc định mới. Hồ sơ nghề nghiệp là bản hiện tại do ứng viên tự cập nhật, không gọi là snapshot lúc nộp. UI thông báo rõ phạm vi hiển thị.

Không schema/database migration, backfill dữ liệu, dependency, IAM hoặc service mới. Profile privacy contract thay đổi theo yêu cầu mới: structured professional fields có thêm read-only projection cho HR phụ trách đơn; API owner/CAS giữ nguyên. Mỗi request đọc kiểm tra lại quyền; không public profile hoặc tìm người toàn cục.

## Migration/rollback và nghiệm thu

Không thay stored JSON/schema/index; rollback code bỏ numbered capability/API và HR profile route, dữ liệu hiện có giữ nguyên. Không reset DB/main. Tests cần count/filter/last/invalid page/TTL/private projection; HR owner/member/other-company/revocation/guest/candidate denial; bản CV đã nộp giữ nguyên khi default đổi. Browser cần xem/sửa/hủy/lưu, trang cuối/filters và responsive. Trạng thái/evidence tại PROGRESS, chưa nhận hoàn tất trước khi chạy kiểm tra.

## Bổ sung R54 — yêu cầu UX ngày30/11/2026

Ứng viên luôn thấy thư viện/upload CV và gợi ý việc làm ngoài form thông tin, ở cả chế độ xem và sửa. Chỉ thông tin cá nhân/nghề nghiệp chuyển xem/sửa. Công tắc gợi ý opt-in lưu riêng bằng các giá trị cá nhân đã lưu, không gửi draft trong form. Trang hồ sơ HR bỏ phần CV; HR tải đúng CV của đơn tại màn hình quản lý ứng viên. Contract API vẫn tương thích, quyền kiểm tra theo từng đơn và immutable pin giữ nguyên; không migration hoặc cloud changes. Rollback chỉ các thay đổi giao diện R54, không xóa CV hay thiết lập đã lưu. Bằng chứng tại [R54 report](../verification/2026-11-30-r54-ui.md).
