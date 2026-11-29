# Nâng cấp xử lý CV bất đồng bộ

Trạng thái: đã triển khai, stack `UPDATE_COMPLETE`, worker `Active`, event source mapping `Enabled`. Chưa nộp CV để kiểm thử worker trên AWS; phạm vi bằng chứng ghi trong `DEPLOY-AWS.md`. Ngày tra giá: 29/11/2026. Region: `ap-southeast-1`.

## Vấn đề cần giải quyết

Trước nâng cấp, API nhận PDF, lưu S3, trích xuất nội dung và ghi hồ sơ trong cùng request. PDF xử lý chậm giữ kết nối của ứng viên và chiếm concurrency của API. Account hiện có quota Lambda 10; luồng mới tách công việc nền, quan sát backlog và xử lý lỗi có kiểm soát.

## Kiến trúc đã triển khai

```mermaid
flowchart LR
  Browser[React / ứng viên và HR] --> Api[Lambda API / phiên và phân quyền]
  Api -->|PDF riêng tư| S3[S3 private]
  Api -->|Transaction: hồ sơ pending và khóa rubric| DB[DynamoDB + hai GSI]
  DB -->|INSERT application| Stream[DynamoDB Streams]
  Stream --> Mapping[Lambda event source mapping]
  Mapping --> Worker[Lambda xử lý PDF]
  S3 -->|Chỉ đọc cv/*| Worker
  Worker -->|Kết quả có điều kiện| DB
  Mapping -->|Hết retry / quá tuổi record| DLQ[SQS giữ metadata lỗi 14 ngày]
  Api --> Logs[CloudWatch Logs]
  Worker --> Logs
  Mapping --> Alarms[CloudWatch alarms]
  DLQ --> Alarms
```

1. API kiểm tra tài khoản ứng viên, định dạng và giới hạn 3 MB, lưu CV private. Transaction lưu hồ sơ ở trạng thái `pending` cùng snapshot tiêu chí và khóa tiêu chí JD khi có hồ sơ đầu tiên. Request không đợi trích xuất PDF.
2. Event source mapping chỉ nhận bản ghi `INSERT` có key `application:`. Worker không có Function URL, không được gọi trực tiếp từ web. Thay đổi kết quả không tạo vòng lặp vì record `MODIFY` bị loại.
3. Worker đọc CV từ S3, dùng thuật toán đối chiếu hiện có, rồi cập nhật hồ sơ theo điều kiện. Event giao trùng không chấm lại hồ sơ đã hoàn tất. Cập nhật đồng thời của HR được giữ bằng optimistic locking.
4. PDF không trích xuất được chuyển sang HR xem thủ công; lỗi hạ tầng được retry. Đã cấu hình batch 1, tối đa 3 lần retry và tuổi record tối đa 1 giờ trước destination SQS.
5. SQS failure destination của DynamoDB Streams chứa metadata invocation, **không phải bản sao đầy đủ CV hoặc đảm bảo có application ID**. Sau khi sửa lỗi, phục hồi bằng cách đọc các hồ sơ `pending` theo JD trong DynamoDB và gọi lại worker bằng quyền vận hành. Không phụ thuộc việc stream còn giữ record sau 24 giờ.
6. HR thấy “Đang phân tích CV”, chưa xếp điểm khi còn pending. Giao diện có nút tải lại; ứng viên vẫn chỉ thấy tiến độ tuyển dụng, không thấy rubric hoặc điểm nội bộ.

## IAM

- Role API: item actions trên đúng bảng, Query trên đúng hai GSI, object actions trong `cv/*` và `logos/*`, ghi đúng log group của API.
- Role worker: GetItem/UpdateItem trên đúng bảng, GetObject trong `cv/*`, đọc đúng stream, gửi đúng queue lỗi, ghi đúng log group worker. `ListStreams` chỉ dùng nếu cơ chế polling yêu cầu và được ghi rõ khi cần resource `*`.
- Worker không có quyền tạo user, đổi policy, đăng tin, xóa CV hoặc truy cập bucket artifact.
- Phiên root tạm thời chỉ đang dùng cho đợt dựng môi trường ban đầu. Chưa tự tạo IAM user, access key hoặc kích hoạt Organizations. Với vận hành thường xuyên cần thiết lập danh tính triển khai riêng và quy trình cấp quyền phù hợp.

## Theo dõi và giới hạn

- Ba alarm chuẩn: lỗi worker, tuổi backlog stream, số message hiện có trong queue lỗi. Alarm hiển thị trên Console; email thông báo vận hành cần SNS riêng nếu muốn bổ sung sau.
- Logs giữ 7 ngày, queue lỗi giữ 14 ngày. Không ghi PDF, mật khẩu, cookie hoặc token vào log.
- Quota concurrency 10 là tổng account trong region, không phải mỗi function. Không tạo reserved concurrency vì account chưa đủ quota phần concurrency không dự trữ theo yêu cầu của Lambda. Backlog có thể tăng khi worker và API cùng bận.
- Retry không thay thế thao tác kiểm tra hồ sơ của HR; kết quả hiện là đối chiếu từ khóa và bằng chứng, chưa phải mô hình ML xác minh tính thật của CV.

## Dự toán bổ sung, chưa phải hóa đơn

Giả định thêm 1.000 CV/tháng, worker 512 MB và 2 giây billed/lượt. Các lượng dùng dưới đây là dự toán; không phải kết quả kiểm thử AWS. Tính theo bậc trả phí, chưa trừ Free Tier/credit, chưa cộng thuế.

| Khoản bổ sung | Giả định | USD/tháng |
|---|---|---:|
| Lambda worker | 1.000 × 2 × 0,5 GiB × 0,0000166667 + 1.000 × 0,0000002 | 0,01687 |
| DynamoDB | Dự phòng 2.000 RRU + 10.000 WRU, đã tính cả GSI trong lượng giả định | 0,00739 |
| S3 GET | 1.000 × 0,0000004 | 0,00040 |
| CloudWatch Logs worker | Nạp 0,1 GiB/tháng, retention 7 ngày | 0,07070 |
| CloudWatch alarms | 3 × 0,10 USD/alarm-tháng | 0,30000 |
| SQS | Dự phòng 10.000 requests × 0,40 USD/triệu | 0,00400 |
| **Tổng bổ sung** | | **khoảng 0,40** |

Cộng mức giả định bản đầu khoảng 0,83 USD/tháng, tổng khoảng **1,23 USD/tháng**. Đây là phép cộng để duyệt thiết kế; chưa trừ thời gian trích xuất chuyển khỏi API, chưa đo số request thực tế từ giao diện và chưa tính đủ mọi kịch bản retry, truyền dữ liệu hay tài nguyên khác trong account. Không cam kết mức tiết kiệm hoặc trần phí. Cảnh báo 5 USD/tháng vẫn là cảnh báo toàn account, không tự chặn phí.

## Phục hồi hồ sơ pending

Sau khi kiểm tra queue lỗi và sửa nguyên nhân, dùng script dưới đây với đúng JD. Mặc định chỉ đếm tối đa 10 hồ sơ pending, không gọi worker. Thêm `--execute` để thực hiện lại; không tự xóa message trong queue lỗi.

```powershell
. .\scripts\aws-env.ps1 -ProjectCredentials
node scripts/retry-aws-reviews.mjs --profile jdmatch-deploy --region ap-southeast-1 --table jd-match-cv-demo --worker jd-match-cv-demo-review --job MA_JD
```

Mã JD là ID trong URL trang việc làm. Thay `MA_JD` bằng ID thật rồi mới chạy. File yêu cầu phục hồi chỉ chứa key hồ sơ và được lưu dưới `.local/aws-deploy/recovery/`; không chứa PDF hoặc nội dung CV.

Kịch bản benchmark đồng bộ cũ chặn stack bật `JD_ASYNC_REVIEW=1`. Chưa có load test hoặc số liệu billed duration cho kiến trúc mới; phép đo sau này phải thu cả API, worker, stream, queue và alarms trong cùng khoảng thời gian.

## Tài liệu tham khảo

- Lambda với DynamoDB Streams: https://docs.aws.amazon.com/lambda/latest/dg/with-ddb.html
- Lỗi và failure destination của DynamoDB event source mapping: https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html
- Báo lỗi từng record: https://docs.aws.amazon.com/lambda/latest/dg/services-ddb-batchfailurereporting.html
- DynamoDB transactions: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html
- Giới hạn concurrency Lambda: https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html
- Giá Lambda: https://aws.amazon.com/lambda/pricing/
- Giá DynamoDB: https://aws.amazon.com/dynamodb/pricing/on-demand/
- Giá S3: https://aws.amazon.com/s3/pricing/
- Giá CloudWatch: https://aws.amazon.com/cloudwatch/pricing/
- Giá SQS: https://aws.amazon.com/sqs/pricing/
- Giá SQS Singapore dạng JSON: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSQueueService/current/ap-southeast-1/index.json
- Giá CloudWatch Singapore dạng JSON: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonCloudWatch/current/ap-southeast-1/index.json
