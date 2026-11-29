# AWS services — hiện có, còn thiếu và phạm vi rút gọn

Intermediate V2 hiện hành: rule-based matching không training là target P0, NLP nâng cao vẫn dự kiến. [ADR0019](adr/0019-intermediate-v2-reconciliation.md) và [PROJECT_SCOPE](PROJECT_SCOPE.md) thay phần deferred rule matching trong quyết định trước V2 bên dưới; chưa thêm engine/service hoặc đổi AWS trong audit.

Ngày đối chiếu: 30/11/2026, Asia/Ho_Chi_Minh. Nguồn: [template ứng dụng](../infra/template.yaml), [template artifacts](../infra/artifacts.yaml), `backend/lambda.mjs`, `backend/review-worker.mjs`, `backend/storage/aws-store.mjs`, [biên bản triển khai 29/11](DEPLOY-AWS.md) và [cloud readiness](CLOUD_READINESS.md).

Đây là kiểm tra code/tài liệu tại local. Trạng thái AWS bên dưới được ghi nhận ở lần triển khai cũ, chưa xác minh lại account/Console hôm nay. Tài nguyên được tạo không chứng minh worker đã xử lý CV thành công. Bản refactor local chưa triển khai lên AWS.

## 1. Phạm vi sản phẩm hiện tại

Người dùng xác nhận NLP/matching nâng cao chỉ đưa vào mục dự kiến vì giới hạn thời gian. Bản hiện tại tập trung nền tảng tuyển dụng, CV/JD, quản lý đơn và hạ tầng liên quan trực tiếp. Trích văn bản, chuẩn hóa alias và đối chiếu từ khóa/rubric hiện có không được mô tả thành mô hình NLP/semantic đã hoàn thiện. Không có kết quả accuracy/benchmark model để công bố.

Định hướng tương lai không cấp quyền mở rộng scoring/ranking/recommendation đang deferred theo [ADR0010](adr/0010-no-automated-fit-ranking.md). Không đổi runtime hoặc xóa tính năng hiện có trong đợt tài liệu này.

## 2. Services đã có code/cấu hình và ghi nhận triển khai cũ

| Service | Tác vụ thực tế | Trạng thái và giới hạn |
|---|---|---|
| AWS Lambda | Một function phục vụ React/static + API; một function review PDF khi bật async | Node.js 22; API 512 MB/30 giây mặc định, worker 512 MB/60 giây. Có code/template và ghi nhận Active ngày 29/11. Chưa chứng minh worker xử lý CV trên AWS; document worker mới chưa tích hợp |
| Amazon S3 | File CV/logo riêng tư; bucket artifacts riêng cho gói triển khai | Có adapter/template; Block Public Access, SSE-S3, TLS. Website hiện chưa được chuyển sang S3/CloudFront; không public bucket CV |
| Amazon DynamoDB | Tài khoản/session, công ty, tin tuyển dụng, đơn và dữ liệu ứng dụng | On-demand, hai GSI `scope`/`secondary`, TTL. Các entity mới có code adapter nhưng chưa nghiệm thu cloud; GSI hiện thiếu sort key cho cursor việc làm mới |
| AWS IAM | Execution role API và role worker riêng | Có cấu hình giới hạn resource. Rollout code mới còn cần rà `dynamodb:ConditionCheckItem` và các access pattern mới; chưa apply policy |
| Amazon CloudWatch | Log API/worker, metrics; ba alarm lỗi worker, backlog stream và queue lỗi | Log mặc định giữ 7 ngày. Alarm chưa có SNS/email action; thông báo budget là luồng khác. Chưa có cloud load test mới |
| Amazon SQS | Failure destination của Lambda event source mapping khi stream record hết retry/quá tuổi | Một queue mã hóa, giữ metadata lỗi 14 ngày. Đây không phải queue đầu vào xử lý tài liệu; chưa có consumer/replay tự động |
| AWS Budgets | Cảnh báo chi phí account | Biên bản cũ ghi budget 5 USD/tháng, ngưỡng 80%/100%, gửi email. Ngoài template ứng dụng; cảnh báo có độ trễ, không tự chặn phí |
| AWS CloudFormation / AWS SAM | Quản lý stack ứng dụng và artifacts bằng IaC | Hai stack được ghi nhận triển khai ngày 29/11. SAM là công cụ/framework triển khai, không phải service runtime bổ sung |

**Không đếm thành service riêng:** Lambda Function URL là tính năng Lambda; DynamoDB Streams, hai GSI và TTL thuộc DynamoDB; log group/alarm thuộc CloudWatch. Nhóm Streams/worker/SQS/alarm có điều kiện `EnableAsyncReview`; default template là `false`, biên bản triển khai cũ ghi đã bật `true`.

## 3. Những tác vụ AWS chưa hoàn tất

| Tác vụ | Phần đã có | Phần còn thiếu |
|---|---|---|
| Review PDF bất đồng bộ đang có | Stream mapping + worker + SQS failure destination trong template | Kiểm thử CV giả trên AWS từ nhận đơn đến lưu kết quả; kiểm tra retry/failure/recovery có giới hạn |
| Pipeline CV/JD mới | Durable tasks, parser PDF/DOCX, worker/recovery đã chạy local | Nối producer/consumer/reconciler trên Lambda; rà quyền, timeout và event contract. Không coi review-worker cũ đã hỗ trợ pipeline này |
| Đồng bộ bản refactor | Code hồ sơ/CV versions/JD draft/ATS/thông báo/trao đổi và storage adapter | Kiểm tra IAM, schema/access patterns, migration/rollback và canary cloud; chưa deploy |
| Cursor việc làm | SQLite indexed cursor và UI đã chạy local | Thiết kế GSI có thứ tự, write paths/facets/backfill và kiểm chứng cloud. AWS hiện giữ mode legacy |
| Giám sát và phục hồi | Có log, metrics, ba alarm và queue lỗi | Runbook kiểm chứng, xử lý record lỗi và lựa chọn người theo dõi Console; email vận hành chỉ thêm nếu thật sự cần |
| Hiệu năng và chi phí | Có local tests/benchmark và công thức dự toán có giả định | Chưa đo tải cloud 500/10k người, usage từng service hoặc đối chiếu Billing sau refactor |

## 4. Đề xuất rút gọn

- Giữ lõi **Lambda + S3 + DynamoDB**; IAM/CloudWatch phục vụ phân quyền và vận hành.
- Tận dụng nhánh bất đồng bộ **DynamoDB Streams + Lambda worker + SQS nhận lỗi** đã có cấu hình. Hoàn thiện tác vụ liên quan trước khi thêm service; không chuyển queue lỗi thành queue đầu vào một cách ngầm định.
- Giữ CloudFormation/SAM và budget hiện có. Chưa thực hiện thay đổi account nào.
- **CloudFront** chỉ là ứng viên bổ sung ưu tiên khi đo cho thấy static/ảnh là nút thắt. Cần proposal cache riêng public/private, kiểm thử và dự toán trước duyệt.
- **Chưa đưa vào phạm vi bắt buộc:** API Gateway, Cognito, Textract, Comprehend, Bedrock, SageMaker, OpenSearch/vector DB, Step Functions, EventBridge, ECS/EKS, RDS, ElastiCache, WAF, SNS/SES và VPC/NAT Gateway. Không có bằng chứng tích hợp/triển khai các service này trong cấu hình hiện tại; danh sách không đồng nghĩa đều đã được đề xuất chính thức.
- OCR ảnh/scan và NLP/semantic model để định hướng phát triển sau; không thêm service để tăng số lượng công nghệ trong đồ án.

Mọi cloud rollout/thêm/xóa tài nguyên vẫn cần kiểm thử local, tài nguyên/chi phí dự kiến và phê duyệt mới. Tài liệu này không cấp quyền deploy hoặc tắt tài nguyên đang có.

## 5. Kiến trúc rút gọn để báo cáo

```mermaid
flowchart LR
  B[Trình duyệt React] --> U[Lambda Function URL]
  U --> A[Lambda API và static]
  A --> D[DynamoDB]
  A --> S[S3 private CV và logo]
  D --> T[DynamoDB Streams: application INSERT]
  T --> W[Lambda review worker cũ]
  W --> S
  W --> D
  T -->|Mapping hết retry hoặc quá tuổi| Q[SQS metadata lỗi]
  A -. Logs .-> C[CloudWatch]
  W -. Logs và metrics .-> C
  Q -. Metrics .-> C
```

Sơ đồ phản ánh thiết kế đang có trong code/template và biên bản cũ, chưa xác minh lại live. IAM bao quanh quyền truy cập; CloudFormation/SAM quản lý triển khai, Budgets theo dõi chi phí. Pipeline tài liệu mới và NLP không được vẽ như đã hoạt động trên AWS.
