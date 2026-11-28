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

## Luồng API và quyền

| Quyền | Luồng |
|---|---|
| Khách | `GET /api/jobs` chỉ trả các trường của tin công khai. |
| Ứng viên | Đăng nhập, gửi PDF tối đa 3 MB và xem các hồ sơ của tài khoản đang đăng nhập. |
| HR | `POST /api/admin/jobs` đăng tin kèm tiêu chí riêng. Các API hồ sơ và tải CV kiểm tra quyền sở hữu tin. |

Máy chủ lấy vai trò từ phiên đăng nhập có cookie HttpOnly, kiểm tra nguồn yêu cầu thay đổi dữ liệu và giới hạn thử đăng nhập. Đăng ký công khai chỉ cấp vai trò ứng viên. Mật khẩu được băm bằng scrypt với salt riêng. Đường dẫn API có thể thấy trong trình duyệt, còn quyền và dữ liệu được kiểm tra phía máy chủ.

PDF có văn bản được trích xuất để tìm đoạn liên quan đến tiêu chí. Các từ khóa thiếu ngữ cảnh hiện ở trạng thái cần HR xác nhận. PDF scan hoặc tệp không trích xuất được chuyển sang xem thủ công. Nhà tuyển dụng chịu trách nhiệm xác minh bằng chứng và quyết định trạng thái tuyển dụng.

## Triển khai AWS

`infra/template.yaml` khai báo Lambda Function URL phục vụ web và API, DynamoDB lưu dữ liệu và phiên, S3 riêng tư lưu CV. Cần AWS SAM CLI, tài khoản AWS đủ quyền triển khai và email quản trị viên do bạn chọn. Chuẩn bị gói rồi triển khai từ thư mục gốc.

```powershell
npm.cmd run build
npm.cmd run package:aws
sam deploy --guided --template-file infra/template.yaml
```

Nhập `AdminEmail` và `AdminPassword` trong quá trình triển khai. Mật khẩu cần ít nhất 12 ký tự. Không lưu cấu hình guided có chứa giá trị mật khẩu vào tệp. URL trong đầu ra `FunctionUrl` là địa chỉ HTTPS của ứng dụng. Đây là hướng triển khai dành cho môi trường AWS mới, dữ liệu trên máy và dữ liệu trong AWS được lưu riêng.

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
