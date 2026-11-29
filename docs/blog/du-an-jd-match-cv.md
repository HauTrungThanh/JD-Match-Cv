# API đã trả 202, vì sao tác vụ vẫn mắc kẹt? Thiết kế luồng bất đồng bộ trên AWS

Chào anh chị và các bạn. Một chức năng xuất báo cáo thường bắt đầu khá đơn giản. Người dùng gửi yêu cầu, backend tổng hợp dữ liệu rồi trả file. Khi báo cáo lớn hơn, chờ toàn bộ quá trình trong một request khiến người dùng dễ gặp timeout.

Đưa công việc vào hàng đợi giúp API phản hồi sớm. Nhưng nếu API đã báo tiếp nhận, worker gặp lỗi giữa chừng hoặc file đã tạo mà giao diện vẫn quay mãi, hệ thống cần xử lý thế nào?

Trong quá trình tìm hiểu AWS, mình chọn tình huống này để phân tích một luồng phối hợp giữa API Gateway, Lambda, DynamoDB, SQS, S3 và CloudWatch. Đây là phương án thiết kế minh họa, chưa phải kết quả triển khai thực tế.

## 1. API tiếp nhận yêu cầu, worker xử lý báo cáo

Luồng mình đề xuất gồm các bước sau.

1. **API Gateway → Lambda API** xác thực người dùng, kiểm tra quyền và tạo một job `PENDING` trong DynamoDB. Ghi thành công thì trả `202 Accepted` cùng `jobId`.
2. **DynamoDB Streams → Lambda publisher → SQS** chuyển job mới sang hàng đợi. Publisher chỉ xử lý sự kiện tạo job, tránh phát việc lại mỗi lần cập nhật trạng thái.
3. **SQS → Lambda worker** lấy công việc, tổng hợp báo cáo và lưu file vào S3 private. Sau khi lưu thành công, worker cập nhật job thành `COMPLETED`, kèm khóa object kết quả.
4. Frontend gọi API trạng thái theo `jobId`. Trang lịch sử dùng GSI để lấy danh sách job của người dùng.

`202` có nghĩa yêu cầu đã được tiếp nhận. Giao diện cần hiển thị tiến trình dựa trên trạng thái job, thay vì báo “xuất báo cáo thành công” ngay lúc này. Phương án này phù hợp khi mỗi job nằm trong giới hạn thời gian thực thi của Lambda.

![Kiến trúc minh họa luồng xuất báo cáo bất đồng bộ với các dịch vụ AWS](assets/serverless-async-report-architecture.png)

## 2. Đóng khoảng hở giữa ghi dữ liệu và gửi vào hàng đợi

Nếu Lambda ghi job vào DynamoDB rồi gọi SQS trực tiếp, một lỗi mạng ở bước thứ hai có thể để lại job `PENDING` nhưng hàng đợi chưa nhận được gì. Hai thao tác này không nằm trong cùng một transaction.

Mình chọn dùng thay đổi đã ghi trong DynamoDB làm nguồn phát công việc qua Streams. Cách tiếp cận này dựa trên CDC trong transactional outbox pattern. Khi gửi SQS thất bại, publisher phải trả lỗi để cơ chế retry tiếp tục xử lý.

Tuy vậy, Streams chỉ giữ dữ liệu trong 24 giờ. Cần cảnh báo khi publisher bị chậm và có cơ chế rà soát job mắc kẹt để phát lại có kiểm soát. Bản ghi job bền vững giúp mình biết công việc nào vẫn chưa đi hết luồng.

## 3. Worker lỗi thì phục hồi đến đâu?

SQS Standard có thể giao lại message. Worker cũng có thể dừng sau khi đã ghi file nhưng chưa cập nhật DynamoDB. Vì vậy, xử lý lại phải là một phần của thiết kế.

- **Kiểm soát quyền xử lý job.** Dùng conditional update để chuyển `PENDING` sang `RUNNING`, kèm thời hạn giữ quyền và mã lần xử lý. Job đã hoàn tất thì bỏ qua. Job đang được worker khác giữ quyền thì chờ xử lý lại. Khi quyền hết hạn, worker mới có thể tiếp quản. Chỉ lần xử lý còn quyền mới được chốt kết quả. File mang mã lần xử lý riêng để worker cũ không ghi đè file được chọn.
- **Giới hạn phạm vi retry.** Bật `ReportBatchItemFailures` và trả đúng các message lỗi để những message đã thành công trong batch không phải chạy lại. Theo khuyến nghị AWS, visibility timeout nên ít nhất bằng sáu lần timeout Lambda, cộng thêm batching window nếu có.
- **Có điểm dừng và đường phục hồi.** Đặt redrive policy đưa message vượt `maxReceiveCount` sang DLQ. Giới hạn concurrency của worker theo khả năng chịu tải của nguồn dữ liệu. Sau khi sửa nguyên nhân, kiểm tra trạng thái job trước khi redrive để tránh chạy lại công việc đã hoàn tất.

DLQ giúp giữ lại message để điều tra. Nó không tự giải quyết lỗi nghiệp vụ hay tự cập nhật trạng thái hiển thị. Job quá hạn cần được kiểm tra cùng lease và DLQ rồi chuyển sang trạng thái cần can thiệp, để người dùng biết công việc đang gặp vấn đề.

## 4. File đã tạo, vì sao giao diện vẫn báo đang chạy?

Ngay cả khi worker hoạt động đúng, danh sách đọc qua GSI vẫn có thể chưa phản ánh trạng thái mới nhất vì index được cập nhật bất đồng bộ. GSI chỉ hỗ trợ eventually consistent reads.

Với màn hình theo dõi một job đã biết khóa chính, mình chọn `GetItem` trên bảng gốc với `ConsistentRead=true`, trong cùng Region. Cách đọc này xác nhận trạng thái đã lưu, còn công việc đang chạy thì vẫn cần thời gian hoàn thành.

Trang lịch sử tiếp tục dùng GSI, nhưng frontend hợp nhất dữ liệu theo `jobId` và phiên bản trạng thái. Một kết quả danh sách cũ không được kéo job từ `COMPLETED` về `PENDING`. Việc polling cũng cần backoff và giới hạn thời gian chờ.

Khi job hoàn tất, API kiểm tra quyền sở hữu rồi mới cấp presigned URL ngắn hạn để tải file S3. URL này cần được bảo vệ như một quyền truy cập, vì người có URL có thể dùng nó trong thời hạn còn hiệu lực.

## 5. Theo dõi cả luồng, không chỉ số lỗi Lambda

Mình muốn giữ `jobId` xuyên suốt log của API, publisher và worker để lần theo một yêu cầu. Trên CloudWatch, các tín hiệu cần theo dõi gồm tuổi message chờ trong SQS, số message ở DLQ, `IteratorAge` của publisher và lỗi hoặc throttling của worker.

Nhờ đó, mình có thể phân biệt công việc chưa được phát, đang xếp hàng, xử lý thất bại hay đã hoàn tất nhưng danh sách chưa đồng bộ. Nếu kiểm chứng thiết kế, mình sẽ chủ động ngắt publisher sau khi ghi job, làm lỗi một message trong batch và dừng worker ngay sau khi ghi S3 để quan sát khả năng phục hồi.

Qua bài toán này, mình thấy phần khó nằm ở việc nối các bước thành một luồng có trạng thái rõ ràng và có đường phục hồi khi một bước bị gián đoạn. Thêm hàng đợi mới chỉ giải quyết được một phần.

Mình vẫn đang tìm hiểu cách cân bằng giữa độ chắc chắn và độ phức tạp khi triển khai. Rất mong anh chị và các bạn góp ý thêm, đặc biệt là kinh nghiệm rà soát job mắc kẹt và lựa chọn thời hạn giữ quyền xử lý phù hợp cho worker.

## Tài liệu tham khảo

1. **AWS Prescriptive Guidance — Transactional outbox pattern**  
   [https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
2. **Amazon DynamoDB Developer Guide — Change data capture for DynamoDB Streams**  
   [https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html)
3. **AWS Lambda Developer Guide — Creating and configuring an Amazon SQS event source mapping**  
   [https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html)
4. **AWS Lambda Developer Guide — Handling errors for an SQS event source in Lambda**  
   [https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html](https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html)
5. **Amazon DynamoDB Developer Guide — DynamoDB read consistency**  
   [https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)
6. **Amazon DynamoDB API Reference — GetItem**  
   [https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_GetItem.html](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_GetItem.html)
7. **Amazon S3 User Guide — Download and upload objects with presigned URLs**  
   [https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html)
8. **Amazon SQS Developer Guide — Available CloudWatch metrics for Amazon SQS**  
   [https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-available-cloudwatch-metrics.html)
9. **AWS Architecture Center — AWS Architecture Icons**  
   [https://aws.amazon.com/architecture/icons/](https://aws.amazon.com/architecture/icons/)

#AWS #AWSStudyGroup #FCJ #FirstCloudJourney #Serverless #SystemDesign #APIGateway #AWSLambda #AmazonSQS #DynamoDB #AmazonS3 #CloudWatch #EventDrivenArchitecture #DistributedSystems
