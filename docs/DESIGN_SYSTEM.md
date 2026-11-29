# Design system — giữ visual identity hiện tại

Nguồn: CSS người dùng tại `D:/frontend_exp/style.css`, hash SHA256 `A1AB4F2136C1096299BBF37E866817AD3DA8B1B6FBF2F717488B2C3EF3C7B87E`; đọc30/11/2026. Skill frontend-design hash `D91970639E9F5C37682AC7AB60094D35F1C7C1F38D731BD56396563AEE10C1D3`. Không ghi đè nguồn.

## Phân tích CSS tham chiếu

- Nền `#020410`, phần lớn chữ/viền/nút `#000`; không có CSS variables/design tokens. Font import Roboto nhưng universal selector dùng Poppins không được import: ghi nhận lỗi, không kế thừa vô điều kiện.
- Full viewport background cover/center với blur20px; khối75%×550px, nội dung58%, form42%, radius10px. Đây là nguyên tắc chia ảnh/nội dung/form; fixed dimensions không phải responsive layout hoàn chỉnh.
- Text40/32/25/16px; controls45–50px; spacing10/25/30/80px. Không có hệ spacing/font scale rõ hoặc media queries.
- Underline pseudo-element opacity/translate .3s; icon scale1.2/.5s; floating label focus/valid .5s. `:valid` không đủ giữ label khi giá trị sai định dạng, nên UI thực tế phải tính cả nonempty.
- Không có focus-visible/reduced-motion/disabled/error/empty/loading system, không có mô tả tương phản an toàn. Không đưa chữ đen trên nút đen hoặc blur20px trở lại UI.

## Nguồn token hiện hành

`frontend/src/styles/tokens.css` là nguồn duy nhất cho palette/font được dùng trong runtime. User đã yêu cầu giữ xanh, font hiện tại và giảm blur; bảo toàn các điều chỉnh đó, dùng CSS cũ làm tham chiếu cấu trúc/hiệu ứng.

| Vai trò | Token / giá trị |
|---|---|
| Nền | `--canvas:#eef1ed`, `--paper:#fff`, `--surface:#f7f9f6` |
| Chữ | `--ink:#192a23`, `--quiet:#4a6255` |
| Hành động | `--accent:#176448`, `--accent-hover:#104f39` |
| Viền/focus | `--line:#d5dfd8`, `--field-edge:#738679`, `--focus:#176448` |
| Font | Bricolage Grotesque headings; Source Sans3/body, system fallback |
| Chuyển động | `--interactive-time:140ms`, tôn trọng reduced-motion |

## Component và quy tắc

Primary/outline/icon buttons, form-field/floating-field, badge/card/panel, JobCard/CompanyLogo, ApplicationStatusStepper, pagination, empty/error/status đều dùng component/CSS hiện có. Không tạo đủ mọi modal/toast/tooltip trong checklist khi nghiệp vụ chưa cần. Không cài UI/animation framework mới.

Trước restyle: chụp trạng thái hiện tại, nêu lỗi hierarchy/spacing/contrast cụ thể, sửa selector ở stylesheet chủ, kiểm tra mobile/keyboard rồi lưu After. Ưu tiên Grid/Flex, min-width:0, wrap và ch thay fixed width gây tràn. Không thêm inline màu/spacing hoặc tokens trùng. Các số động/score/status lấy API, không lấy từ CSS.

Breakpoint hiện có chủ yếu730px navigation/layout,960px auth intro và các điều chỉnh440/460/540px; chưa ép thành framework breakpoint mới. Audit từng flow, không suy ra đã responsive toàn hệ thống chỉ từ sự tồn tại media query.

Chi tiết component/API/state/skills: [FRONTEND_AUDIT](FRONTEND_AUDIT.md). Đây cũng là hướng dẫn UI/UX cho audit V2; không tạo thêm nguồn thiết kế trùng lặp.

## Sáng/tối — R55, 30/11/2026

Nút Moon/Sun tại TopBar dùng lucide-react, label tiếng Việt và aria-pressed, thao tác được bằng bàn phím. `tokens.css` giữ palette sáng, thêm `:root[data-theme='dark']`: canvas#121b17, paper#1c2922, ink#e1ebe4, quiet#b1c4b7, accent#83cba9. `--on-accent` dành cho chữ trên nút và trang đang chọn; giữ màu thương hiệu trên ảnh. Form đăng nhập, error, native controls/color-scheme và muted text theo tokens, không dùng filter đảo màu ảnh/logo.

`frontend/public/theme.js` là script cùng origin chạy trước CSS: chỉ nhận light/dark từ localStorage key `jdmatch-theme`, fallback prefers-color-scheme của máy khi mở trang. TopBar lưu lựa chọn; storage bị chặn thì vẫn đổi được trong trang hiện tại. Không đồng bộ tài khoản/server, không cam kết theo dõi thay đổi OS hoặc tab khác ngay khi trang đang mở. Tệp `/theme.js` có đường phục vụ chính xác/no-cache trong web handler, không mở thêm wildcard hoặc nới CSP. Không dependency/service/schema mới.

Thông báo tuyển dụng nằm ngay sau tiêu đề hồ sơ, trước hai cột thông tin và CV/gợi ý, ở cả chế độ xem/sửa; HR không nhận phần cài đặt này. [Kiểm chứng R55](verification/2026-11-30-r55-ui.md).
