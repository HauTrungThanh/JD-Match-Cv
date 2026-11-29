# Cloud readiness — rollout tối thiểu và các gap còn lại

**Cập nhật30/11/2026:** rollout tối thiểu trong proposal này đã được duyệt riêng và thực hiện tại [W62](AWS_ROLLOUT_2026-11-30.md). Code hai Lambda và đúng API ConditionCheckItem đã cập nhật; stack/hash/public canary đạt. Không bật document worker/cursor GSI mới/admin provisioning; authenticated nghiệp vụ/worker cloud vẫn chưa nghiệm thu. Các đoạn29/11 bên dưới giữ bối cảnh trước duyệt, không phải trạng thái hiện tại hoặc quyền triển khai lần tiếp theo.

Ngày rà soát: 29/11/2026. Region dự kiến `ap-southeast-1`. Không gọi AWS account, không xác minh stack live, không sửa `infra/template.yaml`. [ADR0014](adr/0014-local-quality-and-cloud-readiness.md).

### Bổ sung30/11/2026 sau Phase7–9

DOCX/communication/cursor local chưa nằm trong estimate PDF/review-worker Phase6. Communication status transaction thêm settings guard/inbox write, messages thêm thread/chunk/dedupe/receipt reads/writes; cần đo item bytes và transaction units trước tính chi phí mới. Không gọi giá cũ là chi phí toàn hệ thống mới. Cursor local dùng SQLite job_sort/index, AWS adapter vẫn mode legacy, không giả ordered cursor qua GSI hash-only. Proposed sparse GSI/migration/facets tại ADR0017; chưa sửa active template/IAM hoặc backfill cloud. Company list/provider vẫn đọc legacy jobs, phải đo cùng luồng trình duyệt trước kết luận scale/cost.

## Phạm vi đã kiểm tra

`backend/lambda.mjs`, `review-worker.mjs`, `storage/aws-store.mjs`, `storage/transactions.mjs`, `processing/*`, `infra/template.yaml`, packaging và measurement scripts. API/unit tests dùng temporary SQLite và PDF synthetic; DynamoDB chỉ kiểm tra command builder offline. Đây không phải SAM validation, IAM simulation hoặc Lambda rehearsal.

## Diff tối thiểu đề xuất cho application transaction

Chỉ thêm action vào statement `AccountAndApplicationRecords` của **ApiExecutionRole**, resource giữ `!GetAtt JobTable.Arn`:

```diff
                   - dynamodb:DeleteItem
+                  - dynamodb:ConditionCheckItem
                 Resource: !GetAtt JobTable.Arn
```

Lý do: submission khi JD đã khóa rubric dùng ConditionCheck để tránh apply sau close/archive. Không cần cấp `dynamodb:*`, không cấp lên mọi table/index. Đây là diff để review; chưa apply vào template hay IAM.

## Phương án triển khai từng bước khi được duyệt

1. Read-only SSO: xác nhận profile do chủ account cung cấp, account/region/stack và baseline metrics; không dump Lambda environment/credentials. Kiểm tra drift, quotas, artifact và SAM validation trên máy có SAM CLI.
2. Tạo change set tách biệt: code hiện tại + quyền ConditionCheckItem. Giữ document ingestion synchronous trên Lambda hiện tại; không cấu hình `documentProcessing` khi chưa có worker. Administrator chưa provision cloud.
3. Duyệt change set, snapshot/backup policy và rollback code trước deploy. Canary synthetic: guest/jobs, candidate upload/apply, HR forward status, owner denial, close/apply race. Không dùng CV thật.
4. Durable CV/JD processing là rollout **khác**: cần document-worker Lambda/role, nguồn event, polling/reconciliation bền vững, timeout, leases/retry/dead-letter, alarm và `sourceType` contract. Không tái dùng stream review-worker như thể đã hỗ trợ CV/JD. Thiết kế/ước tính/diff riêng rồi duyệt; proposal hiện tại chưa đủ để bật feature này trên cloud.

Tài nguyên hiện có theo template: Lambda API + Function URL, execution role, DynamoDB hai GSI, S3 private/bucket policy/log group; tùy chọn review-worker/role/stream mapping, SQS failure destination và ba alarm. Không xác nhận chúng đã tồn tại trong account. Rollout tối thiểu không tạo service mới, cập nhật API artifact và policy. Mọi thay đổi ấy vẫn cần duyệt mới.

## Rehearsal và giới hạn chạy đo sau duyệt

- Chạy lại local: `node --test backend/tests/measurement-scenario.test.mjs`. Payload dùng chung với `scripts/measurement/run.mjs`; đã thêm `confirmed:true`. Test thật qua API: đăng JD, nộp PDF128KiB, private projection, trạng thái một chiều, candidate JD snapshot.
- Test durable worker/restart/timeout, hồ sơ và operator audit nằm trong full suite; không dùng local latency làm Lambda Billed Duration.
- Cloud chỉ sau duyệt: dedicated test stack/tag, tối đa100 applications,300 HTTP requests, concurrency2,15 phút; stop khi401/403/429,3 lỗi hoặc hết giới hạn. Không tự retry submission. Script bắt `--execute` và preflight thành công trong một giờ. Preflight/collect có gọi account AWS, chưa chạy trong phase này.
- Thu thập request IDs, HTTP status/latency/PDF bytes, Lambda REPORT/Billed Duration/Max Memory/Init Duration nếu có, DDB consumed capacity gồm GSI, S3 operations/bytes, log ingest/storage. Billing/Cost Explorer sau khi cập nhật; tài nguyên dùng chung phải ghi baseline và cửa sổ đo. Chưa có kết quả các mục cloud.
- Đề xuất ngân sách thử1USD, cảnh báo tháng5USD; **đây là đề xuất, chưa được duyệt mới và không phải hard cap**. Concurrency/request limits không chặn mọi chi phí account. Dừng invocation, gỡ event source được duyệt khi bất thường; storage/alarm vẫn có phí cho tới khi dọn.

## Mô hình chi phí để review

Nguồn máy đọc: [bảng giá và SKU/rateCode/hash](verification/2026-11-29-readiness-prices.json); [inputs/kết quả công thức](verification/2026-11-29-readiness-estimate.json). Bảng giá Singapore tra cứu29/11/2026; on-demand tier đầu có phí, trước Free Tier/credit/discount/tax. Đây là **subtotal theo giả định cho topology review-worker hiện tại**, không phải báo giá toàn bộ feature mới hoặc hóa đơn thực tế.

Tái lập không gọi AWS:

```powershell
node scripts/measurement/readiness-estimate.mjs
```

| Khoản | Giả định100 applications + giữ dữ liệu1 tháng | USD theo công thức |
|---|---|---:|
| Lambda compute |250 API×2s +100 review-worker×3s;512MB,x86_64 |0.006667|
| Lambda requests |350 |0.000070|
| DynamoDB requests |5000RRU +2000WRU, giả định đã gồm transaction/GSI |0.002133|
| DynamoDB storage |0.01GB-month gồm GSI |0.002850|
| S3 requests/storage |100PUT+100GET,100×128KiB giữ1 tháng |0.000845|
| CloudWatch logs |0.01GB ingest; giả định retained7/30 tháng, chưa đo compression |0.007070|
| Ba alarm tiêu chuẩn |Giữ nguyên một tháng |0.300000|
| GetMetricData |100 metric requests |0.001000|
| **Subtotal đã mô hình hóa** |Không gồm khoản loại trừ dưới đây |**0.320634**|

Với **1000 applications/tháng**, cùng giả định tuyến tính và ba alarm cố định: subtotal **0.497344USD/tháng**. Không thể suy ra số này cho500/10k người đồng thời: chưa có request mix, thời lượng, cache hit, object download và Billed Duration thực tế.

Công thức: Lambda=`GB×billedSeconds×rate + invocations×requestRate`; DynamoDB=`RRU×readRate+WRU×writeRate+GBmonth×storageRate`; S3=`PUT×putRate+GET×getRate+GBmonth×storageRate`; logs/alarm/collection cộng tương ứng. Tính theo bytes và paid unit, không trừ Free Tier. Không lấy1GB=1GB giấy tờ: script công khai giả định128KiB và chuyển sangGiB để review; AWS metering/rounding phải đối chiếu khi đo.

Chưa gồm internet transfer/static asset delivery, SQS lỗi, Logs Insights, SAM artifact bucket/version, toàn bộ tài nguyên cũ/chung, repeated runs/retry, dữ liệu CV tích lũy, CDN/WAF/API Gateway hoặc document-worker tương lai, thuế. Counts/RAM/time/log compression là **giả định**, không phải suy ra chắc chắn từ code. Local chưa đo AWS usage; chi phí từ usage thật và Billing đều chưa có. Chưa có before/after cloud để kết luận tiết kiệm hay nên đổiARM/RAM/CDN.

## Dọn và rollback sau thử nghiệm được duyệt

1. Lưu manifest/metrics và hash artifact; loại PII/secrets khỏi evidence.
2. Disable nguồn event và xác nhận không có producer mới trong dedicated test stack. Giữ record lỗi cần điều tra; không purge queue chung.
3. Xác nhận chính xác stack/tag/bucket prefix của lần thử trước khi xóa. Dùng manifest để dọn account/job/application synthetic, các CV/parsed files và SAM artifacts trong phạm vi đã duyệt; kiểm tra versioning/retention.
4. Chỉ delete test stack sau review deletion policy và backup. Bucket còn object có thể chặn xóa; log group/bucket/backup được retain vẫn tính phí. Alarm đang tồn tại có phí theo thời gian; queue/request/transfer còn hoạt động vẫn có thể tính phí.
5. Rollback code/policy không tự rollback dữ liệu. Giữ reader tương thích schemaVersion2, history/profile/snapshot; migration cloud cần dry-run + backup + phê duyệt riêng. Không reset database.

Chưa thực hiện bước cloud nào ở trên. P70a chỉ hoàn tất proposal/rehearsal local; P70b đang chờ duyệt và các gap triển khai.

## Tài liệu tham khảo

- DynamoDB transaction IAM: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis-iam.html
- Lambda pricing: https://aws.amazon.com/lambda/pricing/
- DynamoDB on-demand: https://aws.amazon.com/dynamodb/pricing/on-demand/
- S3 pricing: https://aws.amazon.com/s3/pricing/
- CloudWatch pricing: https://aws.amazon.com/cloudwatch/pricing/
- Lambda REPORT/logs: https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html
- DynamoDB Streams failures: https://docs.aws.amazon.com/lambda/latest/dg/services-dynamodb-errors.html
- Billing độ trễ: https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html

Nguồn offer HTTPS từng region và thời điểm/hash lấy được có trong JSON giá; docs link là tham khảo, không phải bằng chứng đã truy cập account.
