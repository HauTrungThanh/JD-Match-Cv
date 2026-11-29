# ADR 0018 — Phạm vi bàn giao và AWS services gọn

- Ngày: 30/11/2026.
- Trạng thái: Accepted cho yêu cầu phạm vi; phương án cloud vẫn Proposed, chưa được duyệt triển khai.

Update30/11 sau yêu cầu Intermediate V2: ADR0019 thay phần trì hoãn toàn bộ rule-based matching; NLP/ML nâng cao vẫn Future. Cloud tối giản/approval và lịch sử số nhánh vẫn giữ. Nội dung dưới ghi nhận quyết định trước V2.

## Bối cảnh và quyết định

Người dùng xác nhận thời gian không đủ để hoàn thiện NLP/matching nâng cao; chỉ đưa vào định hướng tương lai. Phạm vi hiện tại tập trung nghiệp vụ tuyển dụng và tác vụ AWS liên quan trực tiếp. Không gọi parser/keyword rubric hiện có là NLP model đã nghiệm thu. Giữ giới hạn triển khai tại ADR0010, không đổi thuật toán runtime.

Giữ nền Lambda/S3/DynamoDB cùng IAM, CloudWatch, CloudFormation/SAM và budget đã ghi nhận. Tận dụng nhánh Streams/worker/SQS nhận lỗi đang có cấu hình; chưa thêm service orchestration, identity, ML/OCR, search cluster hay network mới để tăng độ phức tạp. CloudFront là lựa chọn cần đo/đánh giá, chưa chốt tạo tài nguyên.

Nguồn chủ cho danh sách và bằng chứng: [AWS_SERVICE_INVENTORY.md](../AWS_SERVICE_INVENTORY.md). Phân biệt code/template, ghi nhận triển khai 29/11 và kiểm chứng live mới; không ghi trạng thái chưa được xác minh như quan sát hôm nay.

Roadmap tổng thể giữ Phase0–7 trong PROJECT_SPEC. Nhánh kỹ thuật đã mang số cao hơn giữ lịch sử; các phần DOCX/communication/search là task thuộc nhóm chức năng, không tạo thêm phase yêu cầu tổng thể. Chưa tái cấu trúc lịch sử Git hoặc merge main trong quyết định này.

## Tác động và phương án khác

Giảm phạm vi tích hợp cloud theo hạn bàn giao; vẫn phải ghi gaps document worker, cursor DynamoDB, IAM và nghiệm thu cloud. Không đánh dấu task deferred là hoàn thành. Phương án triển khai mọi service trong spec không được chọn do chưa có nhu cầu/đo lường tương ứng và tăng việc vận hành.

Chỉ sửa tài liệu local, không migration dữ liệu/API/schema/IAM/template, không tạo usage AWS. Kiến trúc cloud mục tiêu cần proposal, kiểm thử, chi phí và duyệt mới. Nếu mở rộng phạm vi sau này, bổ sung ADR và acceptance criteria thay vì sửa lịch sử quyết định.
