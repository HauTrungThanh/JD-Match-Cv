# Cập nhật AWS — kế hoạch chờ duyệt, 30/11/2026

## Trạng thái và phạm vi

Nhánh `intermediate/phase-6-aws-rollout`, code ứng dụng tại `5f3bf15`; main Basic giữ nguyên. Đã xác thực phiên CLI tạm thời qua trình duyệt theo yêu cầu người dùng. Chỉ thực hiện đọc AWS và đóng gói local; chưa upload artifact, tạo change set, cập nhật IAM/Lambda, seed hoặc migration cloud. Cổng duyệt theo `AGENTS.md`, Intermediate V2 mục11/21 và ADR0014.

Stack `jd-match-cv-demo`, region `ap-southeast-1`: `UPDATE_COMPLETE`; API/worker Active, mapping Enabled, 54 tin công khai. API512MB/30s, worker512MB/60s, Node22/x86_64. DynamoDB on-demand/2GSI/Streams; S3 private AES256; ba alarm OK, không có AlarmActions; logs7ngày. Quota concurrency account10. Đây là cấu hình đọc thực tế, không chứng minh worker đã xử lý CV thành công. Bằng chứng: [baseline](verification/2026-11-30-w60-live.json).

Phạm vi xin duyệt:

- Cập nhật cùng gói React/backend/shared hiện tại cho hai Lambda. Bao gồm các thay đổi local từ sau bản cloud cũ: CV versions/PDF-DOCX, hồ sơ nghề nghiệp, JD drafts, lịch sử ATS, thông báo/trao đổi và UI R52/R53; không coi toàn bộ Intermediate V2 đã hoàn tất.
- Thêm duy nhất `dynamodb:ConditionCheckItem` vào statement API role trên đúng ARN JobTable. Giữ các quyền và phạm vi tài nguyên khác.
- Giữ cấu hình hiện tại bằng `UsePreviousValue`, kể cả tham số NoEcho; không lấy hoặc nhập lại secrets. Giữ tên bảng/bucket, dữ liệu, index, URL, memory/timeout/architecture và async review hiện tại.
- Không thêm service, GSI, document worker cloud, CloudFront hoặc API Gateway. Không seed/backfill/migration hàng loạt, không bật đo tải. CV/JD parsing vẫn synchronous ở API Lambda; stream worker hiện tại chỉ review application PDF. DOCX application cần HR xem thủ công.
- Cloud adapter vẫn chế độ danh sách legacy: frontend giữ số trang/trang cuối từ danh sách trả về; COUNT/index/cursor tối ưu SQLite local không tự chuyển thành khả năng DynamoDB mới.

Gói ZIP local:23.499.151bytes, SHA256 base64 `xX4yCOa1zKCWVHHmbuRyjiqqr0ZQe3zVCMXDC7V/y4w=`. Chưa upload. Change set dự kiến chỉ sửa ApiFunction, ReviewWorker và ApiExecutionRole. Phải đọc change set trước execute; nếu có Add/Remove/Replacement hoặc diff ngoài phạm vi này thì dừng để review. Chưa có change set thực tế để khẳng định danh sách thay đổi CloudFormation cuối cùng.

## Kiểm thử trước triển khai

| Kiểm tra | Kết quả / bằng chứng |
|---|---|
| Node22.23.5 lint/types/tests/build |76tests pass,0fail; [log](verification/2026-11-30-w60-check.txt) |
| Source guard |0findings trong phạm vi high-confidence patterns; [log](verification/2026-11-30-w60-security.txt) |
| SAM validate --lint |exit0, template hợp lệ sau IAM edit; [log](verification/2026-11-30-w60-sam-validate.txt) |
| Offline AWS package |exit0; [log](verification/2026-11-30-w60-package.txt) |
| Gói/import/tài liệu |36runtime modules khớp source/hash, API import đạt,371links hợp lệ; [log](verification/2026-11-30-w60-foundation.txt) |
| Browser UI local |375/768/1280, view/edit/cancel/save, HR profile scoped, pagination; [R53](verification/2026-11-30-r53-ui.md) |

Không gọi test local là Lambda benchmark. Chưa có canary hoặc Billed Duration cho code mới trên AWS.

## Chi phí tăng thêm dự kiến

Giá công khai Singapore tra ngày30/11/2026 theo giờ Việt Nam (timestamp UTC29/11); trước Free Tier/credits/thuế. [Bảng giá có SKU/rateCode/nguồn/hash](verification/2026-11-30-w60-prices.json), [truyền dữ liệu](verification/2026-11-30-w60-transfer-prices.json). Không có hóa đơn thực tế hoặc số liệu Cost Explorer trong báo cáo này.

| Khoản tăng thêm | Giả định | USD theo đơn giá |
|---|---|---:|
| Artifact S3 Standard |23.499.151 / 2^30 GB ×0,025 USD/GB-tháng, giữ30ngày |0,000547 |
| S3 upload |2PUT ×0,000005 USD/request; dự phòng code+template |0,000010 |
| API compute kiểm tra |20requests ×30s billed giả định ×0,5GB ×0,0000166667 USD/GB-s |0,005000 |
| Lambda requests |20 ×0,0000002 USD |0,000004 |
| DynamoDB reads |Dự phòng10.000RRU ×0,0000001425 USD/RRU |0,001425 |
| Log ingest |Giả định1MiB / 2^30 ×0,70 USD/GB |0,000684 |
| Internet outbound |Giả định5MiB / 2^30 ×0,12 USD/GB |0,000586 |
| **Tổng kịch bản trên** |Không phải lượng sử dụng đo được |**khoảng0,0083** |

Đề xuất hạn mức nội bộ cho đợt cập nhật/kiểm tra **0,05USD tăng thêm**. Đây là dự toán có dự phòng, không phải hard cap AWS. Con số20×30s là giả định tính giá, không bảo đảm trần billed duration vì có initialization; số reads/log/bytes cũng là dự phòng, chưa đo. Control-plane CloudFormation/Lambda/IAM không tạo phí cố định mới trong phạm vi này. Download rollback23,25MB và các lần đọc cấu hình đã thực hiện là usage nhỏ, chưa đối soát Billing; truyền code cùng region và yêu cầu quản lý liên quan có thể có request/storage phụ.

Không thêm phí cố định theo tháng cho service mới; artifact mới khoảng0,00055USD nếu giữ đủ tháng. Ba alarm cũ tương đương0,30USD/tháng trước ưu đãi vẫn tồn tại, không phải phí mới. Storage CV/DynamoDB/log, traffic thật và tính năng chat/CV versions tiếp tục phụ thuộc lượng sử dụng. Không dùng dự toán rollout này làm chi phí vận hành toàn hệ thống hoặc kịch bản500/10.000người.

API Free Tier account hiện trả dữ liệu có Lambda242requests/17,023GB-s và một số service khác; dữ liệu account-wide có độ trễ, không phải usage riêng dự án. Chưa xác minh credit balance. Không trừ ưu đãi để gọi vận hành bằng0USD; không gọi danh sách Free Tier service là các service của đồ án.

## Thực hiện sau duyệt và rollback

1. Kiểm tra lại stack/code hash không đổi từ baseline. Upload gói vào bucket artifact hiện có, dùng prefix riêng đợt này; tạo change set UPDATE và truyền UsePreviousValue cho mọi tham số. Không tạo stack mới.
2. Chỉ execute khi resource diff khớp phạm vi trên, không replacement/delete. Giữ rollback mặc định của CloudFormation, theo dõi events và hai function update status.
3. Canary công khai tối đa20HTTP requests, tuần tự, trong5phút; không retry mutations và không tạo tài khoản/tin/đơn. Kiểm tra home, assets khớp build, catalogue/detail/dates, private rubric không public, guest bị chặn profile/applications/HR routes, demo bypass không bật. Dừng khi có lỗi5xx, timeout hoặc kết quả khác contract. Không đọc CV thật.
4. Thu lại cấu hình/code hashes/stack status/alarm/queue. Kiểm tra đăng nhập, CV, HR và worker trên AWS còn cần phiên ứng dụng của chủ dự án hoặc một canary dữ liệu giả được duyệt riêng; không dùng mật khẩu mẫu lưu local để tự đăng nhập. Bằng chứng local không thay phần cloud chưa kiểm tra này.
5. Nếu canary không đạt, rollback gói code/template/IAM về baseline trong phạm vi đợt cập nhật; giữ DB/S3. Nếu phát hiện ảnh hưởng dữ liệu, dừng ghi và báo chủ dự án. Không tự xóa/reset dữ liệu.

Gói cũ S3 key `jd-match-cv-demo/date-fields/fba678ae49e913033e7fb1313ad19319` còn tồn tại, SSE-S3,23.254.884bytes. Bản tải local khớp SHA256 API và worker baseline `LRGIiq7cMKu62PZ9sEfPOhtttotYGa/oUKp5RH1XEtQ=`. Template Original/Processed và IAM baseline đã lưu trong ignored `.local/aws-deploy/w60/`, không chứa giá trị tham số NoEcho. Bucket artifact không bật versioning; lifecycle30ngày. DynamoDB PITR đang DISABLED; không tự bật vì phát sinh phí. Rollback code không phải backup dữ liệu; cập nhật này không migration, nhưng dữ liệu tính năng mới phát sinh sau rollout được giữ lại.

Không xóa gói rollback trong đợt này. Lifecycle artifact tự hết hạn sau30ngày; tài nguyên ứng dụng cũ vẫn tồn tại và có thể tính phí. Không push Git hoặc merge main trong phạm vi xin duyệt AWS.

## Nguồn AWS

- https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html
- https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_Parameter.html
- https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html
- https://aws.amazon.com/lambda/pricing/
- https://aws.amazon.com/dynamodb/pricing/on-demand/
- https://aws.amazon.com/s3/pricing/
- https://aws.amazon.com/cloudwatch/pricing/
- https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html
