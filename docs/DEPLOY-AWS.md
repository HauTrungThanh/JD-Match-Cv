# Triển khai JD Match CV lên AWS

## Cập nhật mới nhất — 30/11/2026

[Biên bản W62](AWS_ROLLOUT_2026-11-30.md) là nguồn trạng thái mới: người dùng duyệt phạm vi/chi phí, change set `rollout-2026-11-30-f496829` sửa code hai Lambda và quyền API ConditionCheckItem trên đúng bảng. Stack UPDATE_COMPLETE, hai ZIP hashes khớp build,16public/guest checks đạt; tổng18HTTP requests sau deploy. Không thêm service/index, đổi cấu hình, seed hoặc migration. Authenticated CV/HR/worker cloud chưa kiểm tra end-to-end. Mọi cloud change tiếp theo vẫn cần gate V2; nội dung29/11 bên dưới giữ làm lịch sử/hướng dẫn.

URL công khai giữ nguyên: https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/

Ngày 29/11/2026, múi giờ Asia/Saigon. Chủ dự án đã duyệt triển khai bản đầu và nâng cấp xử lý CV bất đồng bộ tại Singapore. AWS Console và AWS CLI đã xác thực bằng phiên tạm thời.

## Trạng thái triển khai

Ngày 29/11/2026, bản tối ưu ảnh/cache/Brotli và tải dữ liệu theo màn hình đã cập nhật bằng change set `performance-static-20261129`; stack `UPDATE_COMPLETE`, chỉ sửa code hai Lambda. Kết quả GET trước/sau và kịch bản 500 người đồng thời nằm trong [PERFORMANCE-500.md](PERFORMANCE-500.md). Đây chưa phải thử tải hoặc hóa đơn thực tế.

- Stack `jd-match-cv-artifacts`: `CREATE_COMPLETE`, chứa bucket private lưu gói triển khai. Artifact hết hạn sau 30 ngày; bucket có chính sách Retain.
- Stack `jd-match-cv-demo`: `UPDATE_COMPLETE`. API và worker đều `Active`, cập nhật code `Successful`; mapping DynamoDB Streams là `Enabled`, stream `KEYS_ONLY`, hai GSI `ACTIVE`.
- URL ứng dụng: https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/
- Budget `jd-match-cv-monthly`: 5 USD/tháng, cảnh báo actual cost ở 80% và 100% tới email chủ dự án đã cung cấp. Phạm vi toàn account, không lọc riêng dự án; không bù trừ credit hoặc refund khi xét cảnh báo, không tự chặn phí.
- Đã seed 54 tin giả, hồ sơ công ty giả, tài khoản HR và ứng viên riêng cho web. Mật khẩu ngẫu nhiên lưu ở `.local/aws-deploy/private/app-access.json`, ACL Windows chỉ cho người dùng hiện tại, SYSTEM và Administrators. Không đưa file này vào Git hoặc chat. Đây không phải mật khẩu tài khoản AWS.
- Lambda không lưu mật khẩu bootstrap. Script seed tạo tài khoản bằng salt và scrypt verifier trong DynamoDB trước khi bàn giao URL. Nếu xóa tài khoản khởi đầu khỏi DB, cần chạy quy trình seed hoặc khôi phục đã được duyệt.
- Chưa chạy load test, chưa kiểm thử nộp CV trên AWS và chưa có hóa đơn được đối chiếu cho đợt này. Việc stack tạo thành công không chứng minh toàn bộ chức năng đã được kiểm thử.
- Bằng chứng: `.local/aws-deploy/deployment.json`, thu bằng `scripts/aws-deployment-status.ps1 -ProjectCredentials`. Trang chủ và API việc làm trả HTTP 200, API trả 54 tin giả. Mapping ghi `No records processed`; chưa có bằng chứng worker đã xử lý CV. Tại lần thu, alarm backlog còn `INSUFFICIENT_DATA`, hai alarm còn lại `OK`; alarm vận hành chưa gắn SNS/email, chỉ hiển thị trên Console. Email cảnh báo budget là cấu hình riêng.

## Kết quả kiểm tra truy cập

- `sts get-caller-identity` thành công. Phiên hiện tại là root; MFA đã có trên Console. Chưa cấu hình IAM Identity Center và chưa có IAM user ở thời điểm kiểm tra.
- Trước triển khai, tại `ap-southeast-1`: `cloudformation describe-stacks` và `dynamodb list-tables` trả danh sách rỗng; `lambda get-account-settings` ghi nhận 0 function và quota concurrency 10, toàn bộ chưa dự trữ.
- `s3api list-buckets` ghi nhận 2 bucket sẵn có trong account. Đây là danh sách cấp account, không xác định tất cả bucket nằm tại Singapore; chưa đọc nội dung bucket.
- Các kết quả trước triển khai trên chỉ mô tả hiện trạng lúc kiểm tra, không phải tài nguyên còn lại sau khi triển khai.
- Phiên đăng nhập CLI đầu tiên đã hết thời gian chờ xác nhận, khiến cổng callback `127.0.0.1` đóng. Đăng nhập lại bằng phiên mới đã thành công và được STS xác nhận. Không dùng URL callback cũ để thử đăng nhập lại.

## Tài nguyên đã được duyệt

- Region `ap-southeast-1` (Singapore), stack ứng dụng `jd-match-cv-demo`.
- Lambda Node.js 22, x86_64, RAM 512 MB, timeout 30 giây; cùng một Function URL HTTPS phục vụ React và API. URL công khai, API riêng tư kiểm tra cookie phiên và quyền phía backend.
- DynamoDB on-demand, bảng và hai GSI `scope`, `secondary`, TTL cho dữ liệu có hạn sử dụng.
- S3 private lưu CV và logo, Block Public Access, SSE-S3. Một bucket private riêng lưu gói triển khai.
- IAM execution role theo template và CloudWatch log group giữ mặc định 7 ngày, điều chỉnh bằng `LogRetentionDays`.
- Lambda API dùng role riêng giới hạn đúng bảng, hai GSI, prefix CV/logo và log group của mình; S3 áp dụng BucketOwnerEnforced và từ chối truy cập không dùng TLS.
- Nâng cấp: DynamoDB Streams `KEYS_ONLY`, Lambda worker 512 MB/x86_64/timeout 60 giây, role riêng, SQS failure destination mã hóa giữ 14 ngày và ba CloudWatch alarm. Bật bằng `EnableAsyncReview=true`; thiết kế, chi phí giả định và quy trình phục hồi tại [AWS-ASYNC-REVIEW.md](AWS-ASYNC-REVIEW.md).
- Không tạo API Gateway, CloudFront, VPC hoặc NAT Gateway ở lần triển khai đầu.
- AWS Budget cảnh báo 5 USD/tháng ở 80% và 100% đã được tạo. Cảnh báo có độ trễ và không phải giới hạn chặn phí.

## Dự toán tháng, không phải lượng sử dụng đo được

Đơn giá on-demand Singapore tải từ AWS ngày 29/11/2026. Tính theo bậc trả phí, chưa trừ Free Tier, credit, chiết khấu và chưa cộng thuế. Các lượng sử dụng sau hoàn toàn là giả định để duyệt triển khai.

| Khoản | Giả định | Chi phí USD/tháng |
|---|---|---:|
| Lambda compute | Tổng 10.000 lượt, 1 giây billed mỗi lượt, 0,5 GiB | 0,08333 |
| Lambda requests | 10.000 lượt, gồm web, ảnh và API | 0,00200 |
| DynamoDB đọc | 50.000 RRU | 0,00713 |
| DynamoDB ghi | 10.000 WRU đã gồm GSI và transaction | 0,00710 |
| DynamoDB lưu trữ | Bảng và GSI tổng 0,1 GiB-tháng | 0,02850 |
| S3 lưu trữ | CV 1 GiB-tháng, gói triển khai 0,1 GiB-tháng | 0,02750 |
| S3 requests | 1.020 PUT/LIST và 1.000 GET | 0,00550 |
| CloudWatch Logs | Nạp 0,1 GiB/tháng, lưu khoảng 0,0233 GiB-tháng với retention 7 ngày | 0,07070 |
| Dữ liệu gửi ra internet | 5 GiB theo mức trả phí 0,12 USD/GB | 0,60000 |
| **Tổng theo giả định** | | **0,83176** |

Bảng này là bản đầu. Phương án bất đồng bộ dự toán thêm khoảng 0,40 USD/tháng với 1.000 CV và các lượng dùng dự phòng nêu trong `AWS-ASYNC-REVIEW.md`; tổng khoảng 1,23 USD/tháng, chưa phải hóa đơn hoặc mức trần.

Công thức Lambda: `10.000 × 1 giây × 0,5 GiB × 0,0000166667 USD/GB-s + 10.000 × 0,0000002 USD/lượt`. Công thức DynamoDB dùng số RRU/WRU, không dùng số API call thay cho consumed capacity.

File nguồn và phép tính đầy đủ nằm trong `.local/aws-deploy/pricing/`, `.local/aws-deploy/prices.json` và `.local/aws-deploy/estimate.json` trên máy chuẩn bị. Những file này không được commit. Chi phí có thể vượt dự toán nếu tăng lượt xem ảnh, tải CV, thời gian Lambda, số đơn vị DynamoDB hoặc lưu lượng khác. Chưa bao gồm domain, dịch vụ email Resend, tài nguyên có sẵn trong tài khoản và lượng dùng vượt giả định. Đây không phải hóa đơn AWS hoặc cam kết trần phí.

## Công cụ trên máy

AWS CLI và SAM CLI tải từ nguồn chính thức, chữ ký Authenticode Amazon hợp lệ. AWS CLI hiện nằm trong `.local/aws-deploy/tools/`; SAM CLI giải nén trong thư mục Temp `jdm-sam` để tránh giới hạn đường dẫn Windows. Chúng không được commit và thư mục Temp có thể bị Windows dọn.

Mở PowerShell tại gốc repo và nạp đường dẫn cho phiên hiện tại:

```powershell
. .\scripts\aws-env.ps1
aws --version
sam --version
```

Máy khác cần cài AWS CLI v2 và AWS SAM CLI từ tài liệu chính thức. Script cũng chấp nhận công cụ đã có trong PATH. Docker không cần thiết cho cách đóng gói Node.js hiện tại; cần đánh giá lại nếu bổ sung module native phụ thuộc Linux.

## Kết nối SSO

Cần SSO Start URL hoặc Issuer URL, SSO region, account và permission set được cấp. Chúng chưa được xác định ở thời điểm chuẩn bị. Nhập trực tiếp qua CLI; không đưa access key, token, mật khẩu HR hoặc cache SSO vào chat hay Git.

```powershell
aws configure sso --profile jdmatch-deploy
aws sso login --profile jdmatch-deploy
```

SSO region là nơi tổ chức cấu hình IAM Identity Center; có thể khác region chạy ứng dụng. Nếu chỉ có tài khoản AWS cá nhân, cần thống nhất cách đăng nhập bằng phiên tạm thời phù hợp trước khi tiếp tục, không tạo access key root.

### Phiên tạm thời bằng tài khoản Console

Máy chuẩn bị hiện dùng `aws login` của AWS CLI v2, chưa dùng SSO. AWS hỗ trợ luồng này cho root, IAM user và danh tính liên kết; với công việc thường xuyên nên cấp danh tính triển khai riêng theo quyền cần thiết. Thông tin đăng nhập tạm thời được CLI quản lý trong `.local/aws-deploy/`, thư mục đã được Git bỏ qua. Không đọc hoặc chia sẻ nội dung cache.

Nạp đúng đường dẫn cấu hình của dự án trước khi dùng profile hiện có:

```powershell
. .\scripts\aws-env.ps1 -ProjectCredentials
aws sts get-caller-identity --profile jdmatch-deploy --region ap-southeast-1 --query '{Account:Account,Arn:Arn}'
```

Khi phiên hết hạn, chạy lệnh dưới đây và hoàn tất xác nhận trong khi tiến trình CLI vẫn đang chờ. Nếu được hỏi region, nhập `ap-southeast-1`. Không dùng tham số `--no-browser` vì lệnh `aws login` ở bản CLI này không hỗ trợ tham số đó.

```powershell
aws login --profile jdmatch-deploy --region ap-southeast-1
```

Nếu trình duyệt không truy cập được cổng callback trên cùng máy, AWS có luồng `aws login --remote --profile jdmatch-deploy --region ap-southeast-1`. Luồng này yêu cầu dán mã xác nhận trực tiếp vào terminal khởi tạo đăng nhập; không gửi mã vào chat hoặc lưu trong Git. Chỉ coi kết nối thành công sau khi STS trả kết quả.

Sau khi có phiên, xác minh danh tính và account bằng STS; kiểm tra tên stack và bucket đang có, quota Lambda, quyền CloudFormation, IAM, Lambda, DynamoDB, S3, CloudWatch và quyền Budgets nếu tạo cảnh báo. Không xuất `aws configure list`, credential files, SSO cache hoặc toàn bộ cấu hình môi trường Lambda vào báo cáo. Chỉ đọc các trường cấu hình cần thiết.

## Đóng gói và tạo change set

Chạy từ gốc repo:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd run package:aws
sam validate --lint --template-file infra/template.yaml --region ap-southeast-1
```

Gói `.aws-build` chứa frontend, module backend, dependency runtime và module hồ sơ. Không chứa `.local`, dữ liệu SQLite, CV cá nhân hoặc thông tin đăng nhập cục bộ.

Sau khi chủ dự án duyệt region, tài nguyên và ngân sách, chuẩn bị bucket artifact trong đúng account/region, rồi tạo CloudFormation change set. Rà tài nguyên trước khi execute; dùng `CAPABILITY_IAM` vì SAM tạo execution role. Đặt tên bảng khác nếu `jd-match` đã tồn tại.

`AdminEmail` xác định tài khoản HR khởi đầu; đợt triển khai demo dùng `hr.admin@jdmatch.example`. Template hiện không nhận `AdminPassword`. Tài khoản được seed qua SDK từ máy triển khai và mật khẩu chỉ lưu local với ACL phù hợp. Lambda chỉ đọc tài khoản đã tạo; không tự tạo tài khoản mới khi thiếu password.

`EnableMeasurement=false`, `EnableAsyncReview=true`, `FunctionMemorySize=512`, `FunctionArchitecture=x86_64`, `LogRetentionDays=7` là cấu hình đã chọn. Không bật reserved concurrency vì quota account hiện là 10, chưa đủ điều kiện giữ phần concurrency chưa dự trữ theo yêu cầu của Lambda.

AWS không dùng SQLite hoặc nút đăng nhập nhanh của demo local. Tài khoản ứng viên mới đăng ký qua web; tài khoản mẫu và 54 tin giả đã seed riêng bằng script sau. Tài khoản mẫu không được công khai mật khẩu hoặc cung cấp API đăng nhập HR bỏ qua xác thực.

```powershell
. .\scripts\aws-env.ps1 -ProjectCredentials
$env:AWS_PROFILE = 'jdmatch-deploy'
$env:AWS_REGION = 'ap-southeast-1'
node scripts/seed-aws.mjs --table jd-match-cv-demo --bucket TEN_BUCKET_CV --seed-demo
```

Thay `TEN_BUCKET_CV` bằng output `CvBucketName` của stack đã duyệt. Script tự giới hạn Windows ACL trước khi ghi file; trên hệ thống POSIX dùng quyền thư mục 0700 và file 0600. Nếu chọn AdminEmail khác, truyền `--admin-email` tương ứng. Chạy lại seed không đặt lại mật khẩu tài khoản đã tồn tại. Khi tài khoản đã tồn tại nhưng mất file truy cập, script dừng để thực hiện phục hồi thay vì tạo file mật khẩu không khớp. Không chạy lên môi trường khác nếu chưa duyệt dữ liệu và quyền sở hữu công ty.

Email quên mật khẩu hiện dùng Resend khi có cấu hình `ResetEmailFrom` và `ResetEmailKey`; mặc định chưa được bật trên AWS. Các giá trị đó cũng cần nhập bảo mật. Không coi việc có UI quên mật khẩu là đã có email hoạt động.

## Sau triển khai

Ghi nhận stack, region, commit và URL từ output `FunctionUrl`. Nếu được yêu cầu kiểm thử, dùng dữ liệu giả và phạm vi đã duyệt; kiểm tra khách xem tin, đăng nhập/đăng ký, quyền HR, CV riêng tư và API từ chối truy cập sai vai trò. Đo tải và chi phí dùng kế hoạch riêng trong `docs/measurement/README.md`, không tự chạy load test.

Thu lại hiện trạng tài nguyên và hai GET công khai, không nộp CV hoặc đo tải:

```powershell
.\scripts\aws-deployment-status.ps1 -ProjectCredentials
```

Script chỉ đọc các trường cấu hình đã chọn, không xuất toàn bộ environment Lambda, cache đăng nhập hoặc mật khẩu. File bằng chứng có timestamp, hash code Lambda và commit local tại lúc thu; nếu còn thay đổi chưa commit, commit local đó chưa đại diện toàn bộ code triển khai.

## Dọn tài nguyên

Chỉ dọn khi được yêu cầu. Xác minh account, region, tên stack và dữ liệu cần giữ. Bucket CV không rỗng có thể khiến xóa stack thất bại; phải sao lưu hoặc được đồng ý xóa nội dung trước. Xóa stack ứng dụng sẽ xóa worker, event source mapping, queue lỗi, alarm và hai log group theo template; cần lưu log hoặc message phục hồi trước nếu cần giữ. Bucket artifact thuộc stack riêng và có Retain, nên vẫn còn khi xóa stack artifact. Kiểm tra cả log group, version object nếu có, bucket còn lại và budget. S3, DynamoDB, log và ba alarm vẫn có thể tính phí khi còn tồn tại. Không xóa thư mục `.local` vì có thể chứa database, CV local và thông tin truy cập cần bảo vệ.

## Tài liệu tham khảo

- Cài AWS CLI: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html
- Cài AWS SAM CLI: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html
- Cấu hình SSO: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html
- Đăng nhập CLI bằng phiên Console tạm thời: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html
- Triển khai SAM: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-deploy.html
- Giá Lambda và truyền dữ liệu: https://aws.amazon.com/lambda/pricing/
- Giá DynamoDB: https://aws.amazon.com/dynamodb/pricing/on-demand/
- Giá S3: https://aws.amazon.com/s3/pricing/
- Giá CloudWatch: https://aws.amazon.com/cloudwatch/pricing/
- AWS Budgets: https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
- Nguồn máy đọc giá Lambda Singapore: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSLambda/current/ap-southeast-1/index.json
- Nguồn máy đọc giá DynamoDB Singapore: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonDynamoDB/current/ap-southeast-1/index.json
- Nguồn máy đọc giá S3 Singapore: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonS3/current/ap-southeast-1/index.json
- Nguồn máy đọc giá CloudWatch Singapore: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonCloudWatch/current/ap-southeast-1/index.json
- Nguồn máy đọc giá truyền dữ liệu Singapore: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/ap-southeast-1/index.json
