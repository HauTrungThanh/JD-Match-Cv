# 500 người truy cập đồng thời: tải ảnh, giới hạn và chi phí

Ngày đánh giá: 29/11/2026. Region ứng dụng: Singapore (`ap-southeast-1`).

## Phạm vi bằng chứng

- AWS CLI xác nhận quota `ConcurrentExecutions=10`, hai function dùng chung phần concurrency chưa dự trữ. Chưa bật Provisioned Concurrency.
- GET đơn lẻ trước sửa: ảnh `office-team.jpg` 2.788.331 byte, `Cache-Control: no-cache`, tổng thời gian 2,726 giây từ máy triển khai. Đây không phải p95 hoặc kết quả 500 người; trạng thái cold/warm chưa xác định.
- Trang việc làm và công ty dùng JPEG nguyên bản; ảnh đi qua cùng Lambda API với đăng nhập và nộp CV. Trang chủ đã có WebP nhưng URL ảnh chưa có cache dài hạn.
- Code ban đầu gọi jobs, companies và session ngay khi mở trang giới thiệu. Ba API call này chưa phải số request đầy đủ: còn HTML, JS, CSS, ảnh, font và logo.

## Thay đổi trong code

- Giữ ảnh và bố cục; tạo WebP nhiều kích thước, không phóng lớn nguồn. Bản rộng đến 4.000 px vẫn có cho ảnh nguồn đủ lớn; ảnh công ty tối đa 3.200 px theo nguồn.
- Import ảnh qua Vite để URL có hash nội dung; tài nguyên `/assets/` dùng `public, max-age=31536000, immutable`. Ảnh đổi nội dung sẽ có URL mới.
- Nén Brotli/gzip cho HTML/JS/CSS/SVG khi build. Máy chủ thương lượng `Accept-Encoding`, trả `Vary`, ETag và hỗ trợ 304. PDF và API riêng tư không được cache chung.
- Lambda chuyển dữ liệu nén thành base64 đúng cách; tránh giải mã nhầm Brotli thành UTF-8.
- Tệp tĩnh không cần kiểm tra tài khoản bootstrap trong DynamoDB khi môi trường Lambda mới khởi tạo.
- Trang giới thiệu chỉ gọi session; danh sách jobs và companies được tải khi vào màn hình cần chúng. Đây là giảm số call theo code, không phải số liệu tải đồng thời.

## Cách tái lập phép đo nhỏ

```powershell
node scripts/measure-static.mjs --phase before
npm.cmd run build
# Triển khai bản sửa vào cùng môi trường đã được duyệt.
node scripts/measure-static.mjs --phase after
```

Script gửi từng GET tuần tự, không gửi cookie hoặc CV, không chạy 500 người. Kết quả ở `.local/performance-500/before.json` và `after.json`. Chạy `before` trước triển khai; không ghi đè để tạo số cũ sau triển khai. Các request tạo lượng dùng AWS nhỏ có tính phí theo biểu giá.

So sánh dung lượng là có thể tái lập với asset cố định. Thời gian mạng đơn lẻ chỉ để quan sát; không kết luận phần trăm giảm độ trễ hoặc chi phí Lambda từ hai lượt GET.

## Kết quả GET trước/sau trên AWS

Change set `performance-static-20261129` chỉ sửa code hai Lambda, không thay tài nguyên hoặc tham số. Stack đạt `UPDATE_COMPLETE`. Thời điểm thu baseline 15:42 và sau cập nhật 15:44 ngày 29/11/2026 (Asia/Saigon).

| Tài nguyên được chọn | Trước, byte | Sau, byte | Ghi chú |
| --- | ---: | ---: | --- |
| Ảnh đăng nhập | 2.788.331 | 353.900 | WebP rộng 1.920 px, giữ ảnh gốc |
| Ảnh trang chủ | 187.986 | 187.986 | Bản 1.920 px giữ nguyên, đổi URL có hash/cache |
| Ảnh việc làm | 402.650 | 60.802 | WebP rộng 1.920 px |
| Ảnh công ty | 537.715 | 97.522 | WebP rộng 1.600 px |
| JavaScript chính | 293.900 | 82.334 | Byte truyền qua HTTP, sau dùng Brotli |
| CSS chính | 61.851 | 11.463 | Byte truyền qua HTTP, sau dùng Brotli |
| HTML | 978 | 978 | Giữ revalidation, không cache immutable |
| **Tổng mẫu tài nguyên** | **4.273.411** | **794.985** | **Giảm 81,40% dung lượng mẫu** |

Các GET đầu tiên của mẫu đều HTTP 200. GET điều kiện dùng ETag của ảnh mới trả 304, body 0 byte. Cache mới của ảnh có hash là `public, max-age=31536000, immutable`. Trình duyệt được phép tái sử dụng ảnh còn hạn mà không gọi Lambda, trừ khi người dùng ép tải lại hoặc cache bị loại bỏ.

Ảnh đăng nhập mất khoảng 2,702 giây trước và 0,505 giây sau ở hai lượt thu. Tuy nhiên HTML sau cập nhật mất khoảng 1,022 giây so với 0,132 giây trước; ảnh trang chủ cũng không nhanh hơn ở lượt thu sau. Không xác định cold/warm, không kiểm soát biến động mạng, nên không gọi đây là mức tăng tốc ổn định. Chỉ dung lượng, mã HTTP, cache và encoding được xác nhận ở phạm vi GET này.

Nếu giả định cả 500 người đều tải đúng toàn bộ mẫu trên một lần, không dùng browser cache và không có tài nguyên khác, egress theo bậc trả phí 0,12 USD/GB và quy đổi nêu dưới là khoảng **0,2388 USD trước** và **0,0444 USD sau**. Đây là phép nhân dự phóng từ byte đo được, không phải chi phí đo cho 500 người hoặc tổng hóa đơn. Màn hình, DPR, ảnh được chọn, request API, font và logo làm con số thực tế khác đi.

## Chi phí của một đợt 500 người

500 người đồng thời không xác định được chi phí: cần số request, dữ liệu gửi đi, thời gian billed, số CV và thời gian lưu dữ liệu. Hai function API/worker được cộng riêng khi có xử lý CV.

Ví dụ minh họa, không phải phép đo hoặc hóa đơn:

- 500 người, 20 request/người: 10.000 request Lambda.
- 512 MB, giả định 100 ms billed/request: `10.000 × 0,5 × 0,1 × 0,0000166667 + 10.000 × 0,0000002 = 0,01033 USD`.
- Nếu billed duration thực tế là 1 giây, cùng số request thành `0,08533 USD`. Không dùng thời gian GET trên máy thay billed duration.
- Giả định mỗi người nhận 5 MB (quy ước MB thập phân), đợt tải nhận 2.500.000.000 byte. Dùng quy đổi minh họa 1 đơn vị GB tính phí = 1.073.741.824 byte và bậc trả phí Singapore 0,12 USD/GB: khoảng `0,2794 USD` truyền ra.
- Cộng hai dòng trên ở giả định 100 ms: khoảng 0,29 USD **chỉ cho requests, compute và egress nêu trên**. Chưa gồm DynamoDB/GSI, S3, CV worker, log, alarm, lưu trữ, thuế hoặc tài nguyên khác.
- Nếu mỗi người chỉ nhận 1 MB thì egress khoảng 0,0559 USD; 10 MB thì khoảng 0,5588 USD. Dung lượng tải là biến quan trọng.
- Các số dùng bậc trả phí trước Free Tier, credit và thuế. Không đồng nghĩa số tiền phải trả ngay hoặc mức trần. Đợt 500 người mỗi ngày cần nhân theo số ngày cho phần usage, không lấy một đợt làm chi phí tháng.

Đơn giá lấy từ nguồn AWS Singapore đã lưu ngày 29/11/2026 tại `.local/aws-deploy/prices.json` và `estimate.json`. Chưa có thử tải 500 người hoặc đối chiếu Billing cho đợt này.

## Giới hạn đồng thời

Quota 10 là số lượt Lambda đang thực thi, không phải chỉ 10 người được vào web. Request ngắn có thể phục vụ nhiều người theo thời gian. Tuy nhiên một trang tạo nhiều request; 500 người mở đồng loạt có thể làm phát sinh HTTP 429/throttle và cold start.

Chưa có bằng chứng bản hiện tại chịu được 500 người đồng thời. CDN không tự giải quyết được burst đăng nhập/nộp CV.

Hướng tính dung lượng sơ bộ: `concurrency cần ≈ request/giây × thời gian thực thi trung bình (giây)`, rồi thêm headroom theo phân phối độ trễ, worker và giới hạn request/giây. Đây là công thức hoạch định; phải xác nhận bằng phép thử có giới hạn được duyệt.

Đề xuất vào Service Quotas → AWS services → AWS Lambda → Concurrent executions để xin tăng theo kế hoạch tải. Tăng quota không tự tạo phí cố định, nhưng cho phép lượng dùng/chi phí tăng; không xem đây là mức chặn ngân sách.

## Bước hạ tầng đề xuất, cần duyệt riêng

Tạo một CloudFront distribution và bucket S3 riêng chỉ chứa frontend/ảnh minh họa, dùng Origin Access Control. Giữ bucket CV private và tách khỏi origin nội dung công khai. Default origin S3; `/api/*` chuyển tới Lambda Function URL với cache disabled, chuyển đúng cookie, query, Origin và host để cơ chế phiên/kiểm tra nguồn vẫn đúng. Cần thiết kế và kiểm tra chuyển tiếp origin trước khi dùng cho đăng nhập.

Backend hiện đối chiếu Origin với domain của Function URL. Nếu đặt CloudFront trước API mà không sửa danh sách origin tin cậy, POST đăng nhập/nộp CV có thể bị 403. Cần cấu hình rõ miền frontend được phép, giữ Host của origin theo yêu cầu Lambda, và không tin giá trị X-Forwarded-Host tùy ý từ client.

HTML cache ngắn hoặc revalidate; file có hash cache dài; CloudFront bật nén tự động. Giai đoạn đầu không cache API để tránh nhầm dữ liệu cá nhân; chỉ cân nhắc GET jobs/companies sau khi rà riêng cache key, response header và độ trễ cập nhật chấp nhận được.

Chi phí bổ sung gồm request/data CloudFront, lưu trữ và request S3. Không bật WAF, Origin Shield, Lambda@Edge hoặc gói thuê bao tháng mặc định. Giá CloudFront phụ thuộc vị trí edge phục vụ người xem, không chỉ region S3. Pay-as-you-go có allowance riêng, không coi allowance là chi phí vận hành bằng 0. Cần chốt dự toán và được chủ dự án duyệt trước khi tạo tài nguyên.

Để giảm bill: ưu tiên giảm byte/request và số call, cache đúng dữ liệu công khai, giữ log 7 ngày, theo dõi retry/error, duy trì giới hạn PDF 3 MB và lịch lưu dữ liệu theo chính sách. Không tự xóa CV hoặc giảm RAM/đổi kiến trúc CPU khi chưa đánh giá ảnh hưởng.

## Tài liệu AWS

- Lambda pricing: https://aws.amazon.com/lambda/pricing/
- Singapore Lambda price list: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSLambda/current/ap-southeast-1/index.json
- Singapore transfer price list: https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AWSDataTransfer/current/ap-southeast-1/index.json
- Lambda quotas: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
- Function URL throttling: https://docs.aws.amazon.com/lambda/latest/dg/urls-configuration.html
- CloudFront pay-as-you-go: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/
- Private S3 origin/OAC: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
