# Đo sử dụng AWS và chi phí JD Match CV

Ngày kiểm tra 28/11/2026, múi giờ Asia/Saigon. Bộ tài liệu này đi cùng code trong working tree hiện tại. Mã HEAD và SHA-256 của các tệp liên quan nằm trong `source-audit.json`.

Chủ dự án đã chọn kết nối bằng **profile SSO trên máy** và yêu cầu **chỉ chuẩn bị tài liệu ở giai đoạn này**. Kế hoạch tài nguyên, region Singapore và ngân sách 1 USD bên dưới là đề xuất cho lần chạy sau. Việc triển khai hoặc chạy tải cần được chủ dự án duyệt khi chuyển sang giai đoạn thực nghiệm.

## Trạng thái có bằng chứng

| Hạng mục | Kết quả kiểm tra | Nguồn kiểm chứng |
|---|---|---|
| AWS CLI, SAM CLI trong PATH | Chưa tìm thấy | `tool-audit-2026-11-28.json` |
| AWS CLI tại đường dẫn cài mặc định Windows | Chưa tìm thấy | Kiểm tra tồn tại tệp |
| Config và credentials tại thư mục AWS mặc định | Chưa tìm thấy | `preflight-2026-11-28.json`, chỉ kiểm tra tồn tại |
| Biến môi trường AWS trong phiên làm việc | Chưa có | Preflight chỉ ghi tên biến |
| Danh tính AWS, account, quyền, region thực tế | Chưa xác minh | AWS CLI hiện thiếu |
| Stack, Function URL AWS đã triển khai | Chưa xác định | Chưa có stack/profile được cung cấp, repo không có endpoint triển khai hoặc samconfig |
| Giá AWS tại Singapore | Đã tải bảng giá công khai | `prices-ap-southeast-1-2026-11-28.json`, có SKU, rateCode, ngày hiệu lực, URL và hash |
| Lượt nộp CV trên AWS | Chưa chạy | Không có manifest của lần chạy AWS |
| Lambda Billed Duration, cold start, RAM thực dùng | Chưa đo | Chờ REPORT từ Lambda |
| Đọc/ghi DynamoDB và GSI, thao tác S3 | Chưa đo | Chờ log telemetry và CloudWatch |
| Chi phí do AWS Billing/Cost Explorer ghi nhận | Chưa thu thập | Chưa có phiên AWS có quyền đọc chi phí |
| Tối ưu trước/sau và mức tiết kiệm | Chưa có kết quả | Chờ hai đợt đo tương đương |

Trạng thái chưa xác định stack chỉ phản ánh khả năng kiểm tra của phiên làm việc này. Account AWS của chủ dự án có thể đã có tài nguyên.

## Code và cấu hình đã đọc

- `infra/template.yaml` cấu hình Lambda Node.js 22, mặc định 512 MB, 30 giây, x86_64, URL `AuthType: NONE`. Ứng dụng xử lý đăng nhập bằng cookie và kiểm tra quyền trong API.
- S3 lưu CV dưới prefix `cv/`, bật cả bốn Block Public Access và mã hóa SSE-S3 AES256. Lambda được phép đọc, ghi, xóa CV.
- DynamoDB dùng on-demand, khóa `key`, hai GSI `scope` và `secondary`, projection `ALL`, TTL `expires`. Phiên, tài khoản và bộ đếm giới hạn yêu cầu cũng nằm trong bảng.
- `backend/web.mjs` phục vụ cả HTML, JavaScript, CSS và ảnh từ gói Lambda. Lượt tải giao diện và dữ liệu gửi ra internet cần được tính trong chi phí toàn dự án.
- `backend/matching/score.mjs` dùng `unpdf`, chuẩn hóa dấu và tìm cụm từ có ngữ cảnh. Kết quả là `matched`, `review` hoặc chuyển xem thủ công. Giao diện HR tính điểm trọng số từ bằng chứng. Code hiện chưa gọi dịch vụ mô hình AI hay OCR.
- Lần nộp CV đầu tiên dùng DynamoDB transaction để lưu hồ sơ và khóa bộ tiêu chí cùng lúc. Các lượt tiếp theo dùng conditional put. GSI phục vụ truy vấn theo tin và theo ứng viên.
- Template hiện chỉ thể hiện các tài nguyên liên quan Lambda, DynamoDB, S3 và IAM do SAM tạo. Với chế độ đo được bổ sung, có thêm log group CloudWatch lưu bảy ngày. Cần đối chiếu tài nguyên thực tế sau khi đăng nhập AWS.

Các tham số mới `EnableMeasurement`, `FunctionMemorySize`, `FunctionArchitecture` phục vụ phép đo. Mặc định lần lượt là `false`, `512`, `x86_64`. Khi bật chế độ đo, Lambda có reserved concurrency 2, log metadata thao tác và trả mã request AWS để ghép bằng chứng. Metadata gồm đơn vị sử dụng và tên thao tác. Nội dung PDF, mật khẩu và cookie được loại khỏi bản ghi này.

## Kết nối an toàn và thông tin còn thiếu

Cần một phiên AWS được xác thực trên máy, hoặc môi trường AWS CloudShell có code hiện tại. Cần thêm region thực hiện, tên stack thử nghiệm nếu đã có, quyền đọc metrics/log và quyền đọc Billing nếu muốn đối chiếu chi phí.

### Đăng nhập qua IAM Identity Center

Cài AWS CLI v2 từ hướng dẫn chính thức, cấu hình profile SSO rồi đăng nhập qua trình duyệt.

```powershell
aws configure sso --profile jdmatch-lab
aws sso login --profile jdmatch-lab
node scripts/measurement/preflight.mjs --profile jdmatch-lab --region ap-southeast-1 --stack TEN_STACK
```

Thông tin SSO start URL, SSO region và permission set lấy từ tổ chức quản lý account. Có thể nhập chúng trực tiếp trong CLI. Nếu account dùng cơ chế đăng nhập khác, dùng phiên role tạm thời theo cơ chế của account. Phiên AWS Console trên trình duyệt và phiên CLI cần được kiểm tra riêng. [Hướng dẫn AWS CLI v2](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html), [SSO với AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html), [AWS CloudShell](https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html).

Không gửi access key, secret key, session token hay mật khẩu HR vào chat. Script preflight dùng STS để xác minh phiên nhưng chỉ lưu trạng thái xác thực. Dữ liệu từ `get-function-configuration` được lọc theo trường, tránh xuất toàn bộ biến môi trường chứa mật khẩu.

Quyền đọc phục vụ đo gồm `sts:GetCallerIdentity`, đọc stack và resource CloudFormation, cấu hình và concurrency Lambda, `dynamodb:DescribeTable`, đọc Block Public Access và encryption S3, `s3:ListBucket` ở bucket thử, `cloudwatch:GetMetricData`, `logs:FilterLogEvents`. Thu thập Billing cần `ce:GetCostAndUsage` và quyền Billing tương ứng của account. Triển khai cần thêm quyền CloudFormation/SAM, tạo Lambda, IAM role, DynamoDB, S3 và log group. Scope các quyền theo stack thử nghiệm trong account.

## Tài nguyên và dự toán cần xác nhận trước triển khai

Region lập dự toán là **ap-southeast-1, Singapore**, chưa phải lựa chọn triển khai đã được chủ dự án xác nhận. Đơn giá được tải ngày **28/11/2026**, USD, bậc on-demand trả phí đầu tiên. Chưa trừ Free Tier, credit hoặc chiết khấu, chưa cộng thuế.

| Khoản | Đơn giá Singapore | Nguồn |
|---|---:|---|
| Lambda x86_64 | 0,0000166667 USD/GB-s và 0,20 USD/triệu lượt | [Lambda pricing](https://aws.amazon.com/lambda/pricing/) |
| Lambda arm64 | 0,0000133334 USD/GB-s | [Lambda pricing](https://aws.amazon.com/lambda/pricing/) |
| DynamoDB Standard on-demand | 0,1425 USD/triệu RRU, 0,71 USD/triệu WRU | [DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/on-demand/) |
| DynamoDB Standard storage | 0,285 USD/GB-tháng theo đơn giá trả phí | [DynamoDB pricing](https://aws.amazon.com/dynamodb/pricing/on-demand/) |
| S3 Standard | 0,025 USD/GB-tháng ở bậc đầu | [S3 pricing](https://aws.amazon.com/s3/pricing/) |
| S3 PUT/COPY/POST/LIST | 0,005 USD/1.000 requests | [S3 pricing](https://aws.amazon.com/s3/pricing/) |
| S3 GET | 0,0004 USD/1.000 requests | [S3 pricing](https://aws.amazon.com/s3/pricing/) |
| CloudWatch Logs Standard ingest, storage | 0,70 USD/GB vào log, 0,03 USD/GB-tháng lưu log | [CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/) |
| CloudWatch GetMetricData | 0,01 USD/1.000 metrics yêu cầu | [CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/) |
| Cost Explorer API | 0,01 USD mỗi paginated request | [Cost Explorer pricing](https://aws.amazon.com/aws-cost-management/aws-cost-explorer/pricing/) |

Các JSON offer chính thức có giá theo region và SKU. Snapshot trong thư mục này giữ cả ngày công bố và ngày hiệu lực. Khi chạy ở ngày hoặc region khác, tải lại giá.

Đề xuất tạo một stack thử nghiệm gồm một Lambda, Function URL công khai, execution role và policy, một bảng DynamoDB có hai GSI, một bucket CV private và một CloudWatch log group. SAM có thể cần bucket chứa gói triển khai. Tên bảng phải riêng, ví dụ `jdmatch-bench-20261128`, để tránh đụng `jd-match` hiện có. Đặt stack tag `Experiment=jd-match-benchmark` để script nhận đúng môi trường được chọn cho thử nghiệm.

**Dự toán trước thử nghiệm** dùng các giả định có ghi rõ sau.

| Thành phần giả định | Số tiền tính theo bảng giá |
|---|---:|
| 300 lượt Lambda, mỗi lượt có Billed Duration 30.000 ms, 512 MB x86_64 | 0,07506015 USD |
| 30.000 WRU và 20.000 RRU tổng bảng cùng GSI | 0,02415 USD |
| 100 PUT CV | 0,0005 USD |
| Giữ 100 PDF × 128 KiB trọn một tháng | 0,00030518 USD |
| Ghi 10 MiB log | 0,00683594 USD |
| Một lần thu thập 12 metrics | 0,00012 USD |
| Tối đa ba paginated requests Cost Explorer | 0,03 USD |

Tổng các giả định trên khoảng **0,137 USD**. Đây là số lập kế hoạch. Thời gian khởi tạo, retry, tải giao diện, dữ liệu ra internet, gói triển khai và thời gian giữ dữ liệu thực tế có thể làm thay đổi tổng. Giả định 30 giây Billed Duration mỗi lượt cũng cần đối chiếu REPORT vì timeout handler và tổng thời gian tính tiền có thể khác nhau. [Quy tắc tính thời gian Lambda](https://aws.amazon.com/lambda/pricing/).

Đề xuất duyệt **1 USD cho một đợt baseline**, cùng ngân sách cảnh báo account **5 USD/tháng**, cảnh báo tại 80% và 100%. Chỉ tạo budget/alert sau khi chủ dự án chọn account và kênh nhận cảnh báo. AWS Budgets có độ trễ và không đảm bảo dừng chi tiêu đúng ngưỡng. Giới hạn requests, thời gian, concurrency và việc gỡ stack là biện pháp kiểm soát trực tiếp. Function URL công khai có thể nhận thêm lưu lượng ngoài script. [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html).

Chưa có tài nguyên AWS nào được tạo bởi đợt công việc này. Việc triển khai và chạy AWS chờ phiên đăng nhập cùng xác nhận tài nguyên/ngân sách.

## Kịch bản baseline

| Bước | Nội dung |
|---|---|
| Chuẩn bị | 10 tài khoản ứng viên `example.invalid`, tối đa 10 tin, một phiên HR của stack thử nghiệm |
| Kiểm tra quyền | Khách xem việc làm, gửi hồ sơ khi chưa đăng nhập nhận 401, API công khai ẩn rubric |
| Nộp hồ sơ | 100 cặp ứng viên–tin khác nhau, concurrency 2, mỗi ứng viên tối đa 10 lượt |
| Bộ PDF | 80 PDF có ngữ cảnh Python/PostgreSQL, 10 PDF chỉ liệt kê từ khóa, 10 PDF ảnh tổng hợp để kiểm tra chuyển xem thủ công |
| Kích thước | Mỗi PDF 128 KiB, một trang. Padding kiểm soát byte, mức phức tạp trích xuất thấp |
| HR | Đọc danh sách đủ hồ sơ, kiểm tra rubric khóa và version 1, đối chiếu trạng thái bằng chứng, tải một CV và so SHA-256, cập nhật trạng thái |
| Ứng viên | Kiểm tra trạng thái cập nhật và dữ liệu công khai |
| Giao diện | Có thể tải tối đa 20 đường dẫn tĩnh từ build đang deploy để lấy mẫu chi phí phục vụ trang |

Một đợt 100 lượt nộp tạo ra nhiều hơn 100 HTTP requests. Script ghi tất cả requests và phase `setup`, `guest`, `authorization`, `apply`, `verify`, `static`. Đợt baseline thành công cần 137 requests nếu GSI trả kết quả ngay và chưa lấy mẫu tệp tĩnh. Request 401 được dự kiến từ bước kiểm tra quyền vẫn là một lượt Lambda có thể tính phí.

Tổng tối đa 300 requests, concurrency phía client tối đa 2, deadline 15 phút, mỗi HTTP request tối đa 35 giây. Dừng khi gặp lỗi xác thực/phân quyền ngoài dự kiến hoặc 429, khi có ba lỗi HTTP ngoài dự kiến, lỗi mạng hoặc hết giới hạn. Các requests đang chạy được chờ hoàn tất và lưu kết quả. Việc nhấn chạy lại tạo run ID và dữ liệu mới, nên cần kiểm tra giới hạn đăng ký 12 lượt/IP trong cửa sổ 15 phút. Script giữ giới hạn hiện có trong ứng dụng.

PDF tổng hợp này phục vụ tính lặp lại của phép đo. Muốn dự phóng cho CV thực tế cần thêm bộ giả lập nhiều trang, dung lượng gần 3 MB và độ phức tạp layout khác nhau. PDF ảnh trong baseline kiểm tra nhánh xem thủ công, code hiện không chạy OCR.

## Tái lập sau khi được duyệt

Chạy từ thư mục gốc repo bằng Node.js 22.13 trở lên. AWS CLI v2 dùng để đọc evidence, SAM CLI dùng lúc triển khai.

1. Chọn stack riêng, tên bảng riêng và profile/region. Chuẩn bị build mới.

```powershell
npm.cmd run build
npm.cmd run package:aws
```

2. Triển khai bằng SAM guided, dùng `infra/template.yaml`, chọn `EnableMeasurement=true`, `FunctionMemorySize=512`, `FunctionArchitecture=x86_64`. Đặt stack tag như trên. Nhập AdminEmail và AdminPassword trực tiếp qua cơ chế NoEcho của tham số. Khi SAM hỏi lưu giá trị tham số, chọn không lưu mật khẩu vào config. Resend để trống trong thử nghiệm này. Nếu account có quota Lambda concurrency nhỏ, cần kiểm tra quota trước khi cấu hình reserved concurrency 2. [SAM deploy](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-deploy.html), [Lambda concurrency](https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html).

```powershell
# Chạy khi kế hoạch tạo tài nguyên đã được duyệt. Chọn tên stack và TableName riêng trong guided.
sam deploy --guided --template-file infra/template.yaml --stack-name jdmatch-bench --profile jdmatch-lab --region ap-southeast-1 --tags Experiment=jd-match-benchmark
```

3. Chạy preflight rồi truyền thông tin HR qua môi trường cục bộ từ secure prompt. Trên PowerShell có thể đọc mật khẩu bằng `Read-Host -AsSecureString`, chỉ chuyển sang môi trường trong thời gian tiến trình đo chạy và xóa biến sau đó. Tránh nhập mật khẩu vào câu lệnh được lưu trong shell history.

```powershell
node scripts/measurement/preflight.mjs --profile jdmatch-lab --region ap-southeast-1 --stack TEN_STACK
$env:JD_BENCH_HR_EMAIL = Read-Host 'Email HR của stack thử nghiệm'
$benchSecret = Read-Host 'Mật khẩu HR' -AsSecureString
$env:JD_BENCH_HR_PASSWORD = [Net.NetworkCredential]::new('', $benchSecret).Password
try {
  node scripts/measurement/run.mjs --execute --count 100 --concurrency 2
} finally {
  Remove-Item Env:JD_BENCH_HR_PASSWORD -ErrorAction SilentlyContinue
  Remove-Item Env:JD_BENCH_HR_EMAIL -ErrorAction SilentlyContinue
  $benchSecret = $null
}
```

Script sinh mật khẩu ứng viên trong bộ nhớ. File `http.jsonl` lưu trạng thái, thời gian, số byte phản hồi, phase và request ID. `manifest.json` lưu cấu hình, SHA của PDF, số lượt và IDs dữ liệu giả. Cookie và mật khẩu được giữ trong bộ nhớ.

Để lấy mẫu tải giao diện, tạo JSON các đường dẫn của đúng build đã deploy, ví dụ `/`, `/images/home-interview.jpg`, `/images/office-team.jpg`, `/images/jobs-workplace.jpg` cùng các `/assets/...` thực tế rồi thêm `--static-paths DUONG_DAN_FILE_JSON`. Đây là mẫu tải HTTP, chưa mô phỏng browser cache hay một phiên truy cập đầy đủ.

4. Đợi log và metrics cập nhật, rồi thu thập evidence. Thay đường dẫn bên dưới bằng run folder được script in ra.

```powershell
node scripts/measurement/collect.mjs --profile jdmatch-lab --run .local/aws-measurement/RUN_ID
node scripts/measurement/prices.mjs --region ap-southeast-1
node scripts/measurement/report.mjs --run .local/aws-measurement/RUN_ID --evidence .local/aws-measurement/RUN_ID/collections/SNAPSHOT/evidence.json --prices .local/aws-measurement/prices.json
```

Có thể dùng `--downloaded` với `prices.mjs` khi các JSON offer đã được tải bằng curl vào thư mục `pricing`. Mỗi lần collect lưu snapshot có timestamp riêng. Thiếu log hoặc metric thì tiếp tục thu thập lại sau khi dữ liệu cập nhật, ghi nhận mức độ đầy đủ theo `coverage`.

5. Khi dữ liệu chi phí đã cập nhật, chạy collect thêm `--billing`. Mỗi lần này gọi Cost Explorer có phí và giới hạn tối đa ba trang kết quả. Phạm vi query là toàn account, region, ngày UTC, nhóm service và usage type. Cần account thử nghiệm riêng hoặc dữ liệu phân bổ đủ chi tiết để quy tiền cho riêng dự án. [Độ trễ Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-exploring-data.html), [GetCostAndUsage](https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetCostAndUsage.html).

## Đọc kết quả và tính tiền

| Loại số liệu | Cách lấy | Giới hạn cần ghi |
|---|---|---|
| HTTP success/error, p50/p95/p99 | `http.jsonl`, manifest | Thời gian đầu cuối từ máy gửi, gồm mạng và xử lý |
| Lambda Invocations, Errors, Throttles, concurrency | CloudWatch metrics | Có độ trễ. API trả 500 được catch có thể không làm tăng Lambda Errors |
| Billed Duration, cấu hình RAM, Max Memory Used | REPORT ghép bằng AWS request ID | Báo đủ số REPORT. Max Memory Used có thể phản ánh mức cao nhất của execution environment |
| Cold/warm | Init Duration và marker lần gọi đầu trong process | Init Duration là bằng chứng init quan sát được. Thiếu trường này chưa đủ kết luận warm, có thể có suppressed init |
| DynamoDB và GSI | ReturnConsumedCapacity `INDEXES`, đối chiếu CloudWatch | Root capacity đã gồm indexes. Lỗi và retry có thể thiếu capacity trả về |
| S3 PUT/GET/DELETE | Log metadata SDK, số attempts, bucket snapshot | Số lệnh SDK thành công là số logical calls. Retry hay request thất bại cần đối chiếu thêm để tính billable requests |
| S3 bytes | ListObjects sau đợt đo | Snapshot tại thời điểm đọc, tính thời gian lưu riêng. Lệnh LIST thu thập evidence cũng có phí |
| DynamoDB bytes, GSI bytes | DescribeTable | Số liệu dung lượng cập nhật khoảng sáu giờ, chưa đủ đo chênh lệch tức thì |
| Log ingest | CloudWatch IncomingBytes | Phạm vi cả cửa sổ thời gian, có thể lẫn request ngoài đợt đo |
| Dữ liệu gửi ra | HTTP response body bytes | Chưa phải số byte internet bị tính phí, thiếu overhead và ảnh hưởng cache/compression |
| Billing/Cost Explorer | Query riêng khi cập nhật | Ghi timestamp, `Estimated`, phạm vi và lưu lượng dùng chung. Tổng vùng/ngày chưa tách được một lần chạy |

Nguồn hướng dẫn đo. [Lambda metrics](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html), [Lambda logs](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html), [Execution environment](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html), [ConsumedCapacity](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ConsumedCapacity.html), [TableDescription](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_TableDescription.html).

Công thức dùng giá gross trước ưu đãi.

```text
Lambda GB-s = SUM(BilledDuration_ms_i / 1000 × MemorySize_MB_i / 1024)
Lambda USD = GB-s × giá GB-s theo kiến trúc + số invocations × giá request
DynamoDB USD = RRU × giá RRU + WRU × giá WRU
S3 requests USD = PUT-class × giá PUT-class + GET-class × giá GET-class
Storage USD = SUM(bytes lưu / 2^30 × phần tháng được lưu × giá GB-tháng)
Logs USD = GB ingest × giá ingest + GB-tháng log lưu × giá storage
Monitoring USD = số metrics truy vấn × giá metric + phí các API/query liên quan
```

Với DynamoDB, cộng root ConsumedCapacity của từng thao tác thành công. Dùng phần Table và GlobalSecondaryIndexes để giải thích phân bổ, tránh cộng chúng thêm lần nữa vào root. Transaction, strong consistency, kích thước làm tròn theo từng item và GSI ảnh hưởng đơn vị tính. Số API calls đơn thuần chưa đủ xác định RRU/WRU. [DynamoDB capacity](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html).

`report.mjs` xuất một subtotal có tên **partialSubtotalUsd** và luôn ghi `complete=false`. Nó chưa gồm storage theo thời gian, toàn bộ transfer, deploy artifact, email Resend, phí CLI thu thập, Cost Explorer, thuế và phần retry không tách được. Số đó cần được đối chiếu và hoàn thiện trước khi dùng làm tổng chi phí dự án. Dữ liệu thiếu giữ trạng thái thiếu. Free Tier hoặc credit làm giảm số phải trả, còn giá gross vẫn thể hiện chi phí vận hành theo đơn giá.

Dự phóng tháng cần số phiên truy cập web, lượt tải asset theo cache, lượt đăng ký/đăng nhập, lượt nộp, thao tác HR, phân bố PDF, tỷ lệ init và thời gian giữ CV/log. Lấy đơn vị sử dụng bình quân theo từng luồng đã đo nhân số lượt của luồng đó, rồi cộng storage và khoản cố định. Với CV tích lũy, tính lượng lưu bình quân theo thời gian, tránh nhân đơn giản số tiền đợt 100 lượt theo tỷ lệ. Cần ghi workload tháng và giữ riêng kết quả Billing.

## So sánh tối ưu

Ứng viên thử đầu tiên là 512 MB so với 1024 MB, cùng x86_64. CPU của Lambda thay đổi theo cấu hình RAM nên thời gian trích PDF có thể thay đổi. 1024 MB cần tổng Billed Duration thấp hơn khoảng một nửa để giảm riêng tiền compute khi số lượt tương đương. Phải dùng thời gian thực đo để kết luận. [Cấu hình memory](https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html).

Chạy baseline và biến thể trên hai môi trường có dữ liệu ban đầu tương đương, cùng code, region, concurrency, PDF và số lượt. Chỉ đổi memory. Lưu CodeSha256, SHA fixture, cấu hình và evidence của mỗi đợt. Giữ riêng phase setup, apply và verify. Báo số lượt init, xử lý khác biệt cold/warm, lặp lại nếu chênh lệch nhỏ. Cả hai đợt phải đạt kiểm tra quyền, số hồ sơ, rubric, evidence, PDF tải lại và trạng thái ứng tuyển. Chưa có dữ liệu để kết luận biến thể nào đáng áp dụng.

## Dọn tài nguyên sau đo

Xuất evidence đã loại bí mật trước. Đối chiếu tên function, bảng và bucket với preflight, tag stack, run IDs và account đang dùng. API hiện chưa có chức năng xóa toàn bộ dữ liệu thử nghiệm, vì vậy stack riêng giúp dọn trọn bộ an toàn.

1. Ngừng gửi requests. Nếu cần chặn lưu lượng mới trong lúc thu thập cuối, dùng reserved concurrency 0 cho đúng function thử nghiệm sau khi xác nhận đang dọn stack.
2. Làm rỗng đúng bucket CV thử nghiệm. Kiểm tra versioning. Nếu có versions hoặc delete markers, xóa cả các phiên bản đó theo hướng dẫn S3. Lệnh recursive sau xóa toàn bộ dữ liệu bucket được chỉ định.
3. Dùng SAM delete để xóa đúng stack thử nghiệm. Đọc kế hoạch xóa, kiểm tra trạng thái hoàn tất và các tài nguyên bị giữ lại.
4. Kiểm tra CloudWatch log group của stack. Log group do template đo khai báo sẽ đi theo stack, còn log group tạo ngoài template có thể còn lại.
5. Kiểm tra bucket/package artifacts SAM, versions Lambda hoặc resource retained, budget/alert và email provider nếu đã cấu hình. Xóa đúng artifact của đợt thử hoặc thiết lập thời gian giữ phù hợp.
6. Đối chiếu Billing sau khi dữ liệu cập nhật. Ghi thời điểm xóa và những tài nguyên còn giữ.

```powershell
# Chỉ chạy sau khi xác nhận bucket riêng của phép đo và đã xuất evidence.
aws s3 rm s3://TEN_BUCKET_THU_NGHIEM/cv/ --recursive --profile jdmatch-lab --region ap-southeast-1
sam delete --stack-name TEN_STACK --profile jdmatch-lab --region ap-southeast-1
```

Đây là hướng dẫn cho người vận hành, chưa có lệnh xóa AWS nào được thực hiện trong phiên hiện tại. CV còn trong S3, artifact triển khai, dữ liệu bảng/GSI, backup và log giữ lại vẫn có thể phát sinh phí lưu trữ. Chặn Lambda chỉ giới hạn xử lý mới. [SAM delete](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/sam-cli-command-reference-sam-delete.html), [Xóa bucket S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/delete-bucket.html).

## Trình tự bài blog

`../blog/du-an-jd-match-cv.md` là bản bài tổng quan dự án dựa trên code và trạng thái hiện tại. Phần chi phí triển khai và kết luận tối ưu được hoàn thiện sau khi có AWS evidence. Sau khi chốt bài tổng quan, tách ba bài theo luồng nghiệp vụ/giao diện, lưu trữ và bảo mật serverless, rồi phép đo và chi phí. Đề cương ở `../blog/ke-hoach-ba-bai.md`.
