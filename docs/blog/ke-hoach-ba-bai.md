# Ba bài chuyên sâu từ bài tổng quan JD Match CV

Nguồn biên soạn là `du-an-jd-match-cv.md` sau khi hoàn thiện phần bằng chứng AWS. Trạng thái hiện tại là đề cương. Các bảng đo, số tiền và kết luận tối ưu sẽ lấy từ cùng một bộ evidence có run ID, region và ngày giá.

## Bài 1 — Từ khách xem tin đến ứng viên và HR

Trình bày mục tiêu sản phẩm, các màn hình React/CSS, trang chủ và danh mục việc làm, thẻ tin cùng trang chi tiết, đăng ký/đăng nhập, luồng ứng viên nộp PDF và HR duyệt hồ sơ. Giải thích bộ tiêu chí nội bộ, version và quy tắc khóa khi có hồ sơ đầu tiên. Dùng ảnh chụp giao diện thực tế của đúng phiên bản bài tổng quan.

Giải thích cơ chế tìm đoạn bằng chứng và các giới hạn với PDF scan, từ đồng nghĩa, thông tin ứng viên khai báo. Nêu rõ code backend tạo bằng chứng và giao diện HR tính điểm trọng số. Kết bài liên kết tới kiến trúc lưu dữ liệu ở bài 2.

## Bài 2 — Đưa luồng ứng tuyển lên Lambda, DynamoDB và S3

Đi từ một HTTP request thật qua Function URL, phiên đăng nhập, quyền sở hữu tin, S3 private và bản ghi DynamoDB. Trình bày schema, hai GSI projection ALL, conditional writes và transaction khóa rubric, retry cùng dọn tệp khi lưu hồ sơ gặp lỗi. Giải thích IAM, Block Public Access, SSE-S3 và cách HR tải CV.

Ghi runtime, memory, architecture, timeout và tài nguyên đúng với stack đã đo. Mô tả build/deploy bằng SAM, cấu hình bí mật an toàn và cách dọn tài nguyên. Nêu việc Lambda đang phục vụ cả assets frontend để dẫn sang bài 3.

## Bài 3 — Đo hiệu năng và tính chi phí JD Match CV từ bằng chứng AWS

Đưa ra bộ PDF giả, số lượt và từng phase, concurrency, giới hạn dừng, điều kiện cold/warm và cách thu thập. Công bố bảng HTTP, REPORT, capacity bảng/GSI, thao tác và storage S3, log cùng chi phí truy vấn evidence.

Giữ riêng bốn phần lượng sử dụng đo được, tiền tính theo đơn giá, tiền AWS Billing/Cost Explorer ghi nhận và dự phóng tháng. Phân tích lượt tải giao diện, cache, retention và tài nguyên dùng chung. Nếu có hai đợt trước/sau, công bố cấu hình, mức độ tương đương, kiểm tra chức năng và số tiền chênh lệch thực đo. Kết luận cấu hình dựa trên các bảng đó.

## Điều kiện hoàn thiện bộ bài

- Bài tổng quan đã có bảng AWS và các nguồn evidence kiểm chứng được.
- Đơn giá gắn với region và ngày tra cứu, giữ link HTTPS đến AWS.
- Mọi ảnh chụp triển khai hoặc log đều lấy từ môi trường đã thực hiện và đã loại bí mật.
- Các số liệu giống nhau giữa bài tổng quan và ba bài tách, có giải thích khi phạm vi hoặc đợt chạy khác nhau.
- Dùng ngôi “mình”, gọi người đọc là “anh chị và các bạn”.
