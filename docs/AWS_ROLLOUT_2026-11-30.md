# Cập nhật AWS — đã triển khai, 30/11/2026

## Biên bản thực hiện sau duyệt

Người dùng duyệt bằng câu “Duyệt cập nhật theo kế hoạch”. Checkpoint chuẩn bị `f496829`; code ứng dụng `5f3bf15`; nhánh `intermediate/phase-6-aws-rollout`. Main vẫn `46b4cdc364d4c6ca5a45c35833592233874ee34b`, không push/merge.

Change set `rollout-2026-11-30-f496829` đã execute. Stack `UPDATE_COMPLETE` lúc `2026-11-29T19:48:12.693Z`, tương đương02:48:12 ngày30/11 giờ Việt Nam. [Change set](verification/2026-11-30-w62-change-set.json) chỉ3Modify/Replacement False; [diff processed](verification/2026-11-30-w62-template-diff.json) chỉ hai Code.S3Key và một action IAM; [sự kiện](verification/2026-11-30-w62-events.json). Mọi tham số dùng UsePreviousValue, không đọc giá trị secrets.

**Website công khai:** https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/

| Nghiệm thu | Kết quả thực tế |
|---|---|
| Hai Lambda |Active/Successful, cả hai ZIP SHA256 khớp `xX4yCOa1zKCWVHHmbuRyjiqqr0ZQe3zVCMXDC7V/y4w=`; [live](verification/2026-11-30-w62-live.json) |
| IAM |Chỉ thêm ConditionCheckItem trên đúng bảng; policy còn lại deep-equal baseline; [kết quả](verification/2026-11-30-w62-iam.json) |
| Canary công khai |16/16checks đạt, tuần tự trong3,146giây, không request ghi dữ liệu; [raw rows](verification/2026-11-30-w62-canary.json) |
| Static |Index/JS/CSS hash khớp build local; asset cache immutable, ETag304 |
| Catalogue/quyền khách |54tin, list/detail cùng dữ liệu/ngày hợp lệ, không criteria/private fields; API profile/CV/đơn/HR trả401 khi guest; demo shortcut disabled |
| Hạ tầng giữ nguyên |DynamoDB ACTIVE/2GSI/Streams; S3 Block Public Access/AES256; mapping Enabled, queue lỗi0,3alarm OK/không action, logs7ngày |

Sau khi thêm script và tài liệu rollout, chạy lại [lint/types/76tests/build](verification/2026-11-30-w62-check.txt) đạt, [source guard](verification/2026-11-30-w62-security.txt)0findings và [foundation](verification/2026-11-30-w62-foundation.txt)36runtime modules khớp source/import, các link nội bộ đạt. Script canary không nằm trong gói Lambda; không thay code ứng dụng sau deploy.

Script tái lập sau khi duyệt số request/ngân sách, cần build cùng phiên bản để đối chiếu `dist/`:

```powershell
node scripts/aws-rollout-canary.mjs --origin https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws --out .local/aws-deploy/canary-repeat.json
```

Script chỉ GET, tối đa20requests/5phút, dừng khi lỗi contract/timeout; không cookie/mật khẩu/CV. Hai GET status sau canary đưa tổng kiểm tra HTTP sau deploy lên18/20. Không chạy browser hoặc load test cloud thêm.

### Lượng sử dụng đo được và chi phí tính riêng mẫu canary

[16Lambda REPORT](verification/2026-11-30-w62-lambda-sample.json) ghép đúng16AWS RequestId. Tổng Billed Duration **1.245ms =1,245giây**,512MB ⇒ **0,6225GB-s**; Max Memory Used lớn nhất133MB. Một REPORT có Init Duration; các REPORT còn lại không có trường này, không tự coi tất cả là warm. Canary nhận528.193bytes sau client decoding; không phải số byte billing Internet.

Theo đơn giá Singapore đã tra: compute0,6225×0,0000166667 = **0,000010375USD**; requests16×0,0000002 = **0,0000032USD**; tổng riêng Lambda mẫu này **khoảng0,000013575USD trước ưu đãi**. Đây là giá tính từ lượng sử dụng đo được, **không phải AWS Billing**. Không gồm hai GET status, artifact, DynamoDB/GSI, S3, CloudWatch, transfer hoặc traffic khác. Measurement instrumentation giữ tắt; chưa tách usage các khoản này hoặc đối soát Billing. Dự toán0,0083USD/dự phòng0,05USD bên dưới là kịch bản trước chạy, không phải hóa đơn.

Không thêm service, đổi table/index/config, seed/backfill/migration/xóa DB hoặc tạo tài khoản/CV canary. Đăng nhập/hồ sơ/CV/HR thực tế trên AWS và worker xử lý CV **chưa nghiệm thu end-to-end** trong phạm vi chỉ GET này. Local tests không thay cloud proof. Document worker cloud, ordered cursor/GSI mới, admin provisioning và matchingV2 vẫn chưa hoàn tất; không nghiệm thu toàn bộ Phase6/Intermediate.

CLI hết hạn một lần sau tạo change set; đăng nhập lại rồi tiếp tục đúng change set, không tạo/execute lặp. Không cần rollback vì các kiểm tra được duyệt đều đạt. Code/template/policy cũ vẫn giữ local, artifact cũ không bị xóa. Artifact mới dùng prefix `jd-match-cv-demo/rollout-2026-11-30-f496829/`, lifecycle30ngày; tài nguyên cũ vẫn có thể tính phí.

## Kế hoạch được duyệt — bối cảnh trước thực hiện

## Trạng thái và phạm vi

Tại thời điểm chuẩn bị: nhánh `intermediate/phase-6-aws-rollout`, code ứng dụng tại `5f3bf15`; main Basic giữ nguyên. Đã xác thực phiên CLI tạm thời qua trình duyệt theo yêu cầu người dùng. Chỉ thực hiện đọc AWS và đóng gói local; chưa upload artifact, tạo change set, cập nhật IAM/Lambda, seed hoặc migration cloud. Cổng duyệt theo `AGENTS.md`, Intermediate V2 mục11/21 và ADR0014. Trạng thái sau thực hiện ở biên bản trên.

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
