# JD Match CV

Ứng dụng tuyển dụng cho khách xem việc làm, ứng viên nộp CV và HR đăng tin, duyệt hồ sơ theo tiêu chí nội bộ.

## Cấu trúc dự án

```text
frontend/
  public/           Ảnh và tệp tĩnh
  src/
    features/       Đăng nhập, ứng viên và nhà tuyển dụng
    shared/         Component, kiểu dữ liệu và API client dùng chung
    styles/         Stylesheet và token giao diện
backend/
  api.mjs           Điểm vào API và kiểm tra quyền
  index.mjs         Máy chủ chạy trên máy
  lambda.mjs        Điểm vào AWS Lambda
  matching/         Trích văn bản PDF và đối chiếu tiêu chí
  storage/          SQLite và tệp cục bộ, hoặc DynamoDB và S3
  tests/            Kiểm thử tích hợp API
infra/              Mẫu triển khai AWS SAM
scripts/            Đóng gói ứng dụng cho Lambda
docs/               Tài liệu thiết kế giao diện
```

Frontend dùng React, TypeScript, Vite và CSS. Backend dùng Node.js. Hai phần dùng chung một `package-lock.json` ở gốc dự án. Xem thêm [quy ước giao diện](docs/DESIGN.md) và [nguồn ảnh](frontend/public/images/ATTRIBUTION.txt).

## Chạy trên máy

Cần Node.js 22.13 trở lên.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

Mở [http://127.0.0.1:4174/](http://127.0.0.1:4174/). Khách xem tin trực tiếp. Ứng viên có thể tự đăng ký hoặc quay về tin đang xem sau khi đăng nhập. Máy chủ tạo thông tin đăng nhập HR cục bộ tại `.local/admin-access.txt` trong lần chạy đầu tiên. Tệp CV và dữ liệu SQLite nằm trong `.local/` và được loại khỏi mã nguồn và gói triển khai. Để dùng tài khoản HR khác cho một kho dữ liệu mới, cấu hình `JD_ADMIN_EMAIL` và `JD_ADMIN_PASSWORD` trước khi khởi động.

Chạy `npm test` để kiểm tra API. Nếu cổng 4174 đang được dùng, chạy `npm start -- --port 4175` rồi mở cổng 4175.

Chạy `npm run demo` để mở bản thử ở [cổng 4175](http://127.0.0.1:4175/#dang-nhap). Bản thử có 54 tin mẫu thuộc 8 công ty giả định, gồm 4 tin không yêu cầu kinh nghiệm. Hai nút đăng nhập nhanh dùng tài khoản và dữ liệu trong `.local/demo-ui/`. Liên kết đặt lại mật khẩu của bản demo được lưu trong `.local/demo-ui/reset-outbox/`.

Trang việc làm có bộ lọc vị trí tuyển dụng, địa điểm và kinh nghiệm, kết hợp với tìm kiếm. Danh sách hiển thị tối đa 5 hàng mỗi trang: 10 tin trên lưới hai cột, 5 tin trên màn hình một cột. Thay đổi tìm kiếm hoặc bộ lọc đưa kết quả về trang đầu. Trang công ty chỉ tìm theo tên hoặc lĩnh vực; không dùng các bộ lọc chi tiết việc làm.

HR sửa hồ sơ doanh nghiệp tại **Quản lý tuyển dụng → Thông tin công ty**. Các mục gồm lĩnh vực, giới thiệu, quy mô, địa chỉ và website HTTPS; có thể để trống mục chưa muốn công bố. Dữ liệu được lưu trong SQLite/DynamoDB, kiểm tra quyền sở hữu công ty và phiên bản để tránh ghi đè biểu mẫu cũ. Trang chi tiết công ty hiển thị phần giới thiệu, thông tin liên hệ và các tin đang tuyển. Dữ liệu giới thiệu của 8 công ty mẫu chỉ được khởi tạo trong demo; chỉnh sửa của HR được giữ lại qua các lần khởi động.

HR đổi logo tại **Quản lý tuyển dụng → Logo công ty**: chọn công ty mình quản lý, chọn ảnh PNG/JPG/WebP tối đa 5 MB, xem trước rồi lưu. Ảnh được giữ nguyên tỉ lệ và căn giữa trong PNG vuông 512 × 512 px. Máy chủ kiểm tra ảnh và quyền sở hữu trước khi lưu; logo dùng chung cho trang công ty và các tin của công ty đó. Công ty chưa có ảnh dùng chữ viết tắt với màu riêng. Dữ liệu logo cục bộ nằm trong `uploads/logos/` của thư mục dữ liệu đang chạy.

Avatar tròn cạnh tên tài khoản mở **Hồ sơ cá nhân**. HR cập nhật tên, số điện thoại và chức danh; ứng viên cập nhật thông tin cá nhân, vị trí và địa điểm mong muốn, tải CV PDF riêng tư tối đa 3 MB. Gợi ý việc làm mặc định tắt và cần có CV trước khi bật. Gợi ý hiện dùng từ khóa trong CV và nội dung JD công khai, không sử dụng tiêu chí chấm nội bộ; đây là gợi ý tham khảo, không phải kết quả xét tuyển.

Một công ty có thể có nhiều HR. Tại **Quản lý tuyển dụng → Quản lý HR**, tạo liên kết mời theo email, rồi gửi thủ công cho HR. Liên kết hết hạn sau 7 ngày; người nhận tạo tài khoản HR hoặc đăng nhập tài khoản HR hiện có để nhận lời mời. Thành viên có quyền dùng chung tin, tiêu chí, hồ sơ ứng tuyển, thông tin và logo của công ty; hồ sơ cá nhân vẫn tách riêng theo tài khoản.

## Luồng API và quyền

| Quyền | Luồng |
|---|---|
| Khách | `GET /api/jobs` chỉ trả các trường của tin công khai. |
| Ứng viên | Đăng nhập, gửi PDF tối đa 3 MB và xem các hồ sơ của tài khoản đang đăng nhập. |
| HR | `POST /api/admin/jobs` đăng tin kèm tiêu chí riêng. Các API hồ sơ và tải CV kiểm tra quyền sở hữu tin. |

`GET /api/companies` trả tên và logo công khai; `GET /api/admin/companies` chỉ trả công ty HR hiện tại quản lý. `POST /api/admin/companies/:id/logo` yêu cầu phiên HR, cùng nguồn và quyền sở hữu công ty. Ảnh được đọc qua URL có phiên bản `/api/company-logos/:id/:version`. Trên AWS, ảnh lưu dưới tiền tố `logos/` trong S3 private, metadata lưu ở DynamoDB; CV tiếp tục dùng tiền tố `cv/` riêng.

`PATCH /api/admin/companies/:id` cập nhật hồ sơ công ty, cần gửi các trường thông tin và `profileVersion` hiện tại. API công khai chỉ trả thông tin giới thiệu và logo, không trả chủ sở hữu hoặc tiêu chí chấm CV.

Máy chủ lấy vai trò từ phiên đăng nhập có cookie HttpOnly, kiểm tra nguồn yêu cầu thay đổi dữ liệu và giới hạn thử đăng nhập. Đăng ký công khai chỉ cấp vai trò ứng viên. Mật khẩu được băm bằng scrypt với salt riêng. Đường dẫn API có thể thấy trong trình duyệt, còn quyền và dữ liệu được kiểm tra phía máy chủ.

PDF có văn bản được trích xuất để tìm đoạn liên quan đến tiêu chí. Các từ khóa thiếu ngữ cảnh hiện ở trạng thái cần HR xác nhận. PDF scan hoặc tệp không trích xuất được chuyển sang xem thủ công. Nhà tuyển dụng chịu trách nhiệm xác minh bằng chứng và quyết định trạng thái tuyển dụng.

HR sở hữu tin có thể thêm, xóa hoặc điều chỉnh tiêu chí khi tin chưa có hồ sơ. Tổng trọng số là 100. Lần nộp CV thành công đầu tiên khóa phiên bản tiêu chí của tin. Hồ sơ nộp về sau sử dụng phiên bản đã khóa. Đợt tuyển dụng cần bộ tiêu chí khác dùng một tin riêng.

## Triển khai AWS

`infra/template.yaml` khai báo Lambda Function URL phục vụ web và API, DynamoDB lưu dữ liệu và phiên, S3 riêng tư lưu CV. Cần AWS SAM CLI, tài khoản AWS đủ quyền triển khai và email quản trị viên do bạn chọn. Chuẩn bị gói rồi triển khai từ thư mục gốc.

```powershell
npm.cmd run build
npm.cmd run package:aws
sam deploy --guided --template-file infra/template.yaml
```

Nhập `AdminEmail` và `AdminPassword` trong quá trình triển khai. Mật khẩu cần ít nhất 12 ký tự. Không lưu cấu hình guided có chứa giá trị mật khẩu vào tệp. URL trong đầu ra `FunctionUrl` là địa chỉ HTTPS của ứng dụng. Đây là hướng triển khai dành cho môi trường AWS mới, dữ liệu trên máy và dữ liệu trong AWS được lưu riêng.

Để gửi email đặt lại mật khẩu khi triển khai, cấu hình `ResetEmailFrom` bằng địa chỉ gửi đã xác minh trên Resend và truyền khóa `ResetEmailKey` qua cấu hình triển khai bảo mật. Khi chạy Node.js cục bộ ngoài chế độ demo, dùng `JD_RESET_EMAIL_FROM` và `JD_RESET_EMAIL_KEY` nếu muốn gửi email thật. Liên kết đặt lại có hiệu lực 30 phút. Tùy chọn ghi nhớ đăng nhập giữ phiên tối đa 30 ngày.

## Đo sử dụng AWS và viết bài dự án

Xem [kịch bản, script, dự toán và hướng dẫn kết nối AWS](docs/measurement/README.md), [bản thảo bài tổng quan](docs/blog/du-an-jd-match-cv.md) và [đề cương ba bài chuyên sâu](docs/blog/ke-hoach-ba-bai.md). Trạng thái ngày 28/11/2026 đang chờ kết nối AWS để chạy phép đo. Bảng giá đã lưu có nguồn theo region, các số dự toán được ghi riêng với kết quả sử dụng và Billing.

## Các nhánh chức năng dự kiến

Nhánh `main` là bản tích hợp dùng chung. Khi bắt đầu một chức năng, tạo nhánh từ `main` mới nhất. Mỗi nhánh gồm phần giao diện, API và kiểm thử liên quan. Mở pull request về `main` sau khi chạy `npm run build` và `npm test`.

| Nhánh | Phạm vi |
| --- | --- |
| `feature/auth-rbac` | Đăng ký, đăng nhập, phiên và phân quyền ứng viên/HR |
| `feature/job-management` | HR đăng tin, khách xem và tìm việc, tiêu chí nội bộ |
| `feature/cv-application` | Ứng viên nộp PDF và xem trạng thái đơn |
| `feature/cv-matching` | Trích văn bản PDF, đối chiếu tiêu chí và đưa bằng chứng |
| `feature/hr-review` | Bảng hồ sơ HR, xem bằng chứng và cập nhật trạng thái |
| `feature/aws-deploy` | Tích hợp và triển khai Lambda, DynamoDB, S3 |
