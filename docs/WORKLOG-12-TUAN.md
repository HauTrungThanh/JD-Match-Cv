# Nhật ký kế hoạch 12 tuần JD Match CV

**Lịch sử kế hoạch trước V2, không phải nhật ký đã hoàn thành.** Khung chủ đề/ngày và phân loại bằng chứng hiện hành tại [worklog/EVIDENCE_INDEX.md](worklog/EVIDENCE_INDEX.md); không gán capstone vào tuần đầu khi chưa có hoạt động/evidence. Không dùng PDF/LaTeX cũ như worklog cuối đã xác minh.

Kế hoạch gồm 5 ngày làm việc mỗi tuần, từ thứ Hai đến thứ Sáu. Điền ngày bắt đầu, ngày hoàn thành cùng kết quả và minh chứng thực tế khi thực hiện. [Mẫu Worklog AWS FCJ](https://workshop-sample.awsfcaj.com/1-worklog/1.1-week1/)

JD Match CV dùng React, TypeScript và Vite cho giao diện, Node.js cho backend. Web có ba luồng chính gồm khách xem việc làm, ứng viên nộp PDF và HR đăng tin, đối chiếu CV với tiêu chí rồi duyệt hồ sơ. Bản cục bộ dùng SQLite và lưu tệp trên máy. [README dự án](../README.md)

## Mục lục Worklog

- [Tuần 1 — Rà soát dự án và xác định phạm vi](#tuan-1)
- [Tuần 2 — Đăng nhập và phân quyền](#tuan-2)
- [Tuần 3 — Đăng và tra cứu tin tuyển dụng](#tuan-3)
- [Tuần 4 — Nộp CV và theo dõi hồ sơ](#tuan-4)
- [Tuần 5 — Đối chiếu CV với tiêu chí JD](#tuan-5)
- [Tuần 6 — Duyệt hồ sơ và chạy thử đầu cuối](#tuan-6)
- [Tuần 7 — Chuẩn bị triển khai AWS](#tuan-7)
- [Tuần 8 — Triển khai bản thử nghiệm trên AWS](#tuan-8)
- [Tuần 9 — Kiểm tra dữ liệu và quyền trên AWS](#tuan-9)
- [Tuần 10 — Giám sát và theo dõi chi phí AWS](#tuan-10)
- [Tuần 11 — Nghiệm thu và diễn tập triển khai lại](#tuan-11)
- [Tuần 12 — Demo và bàn giao](#tuan-12)

## Dịch vụ AWS trong kế hoạch triển khai

| Dịch vụ hoặc công cụ | Vai trò trong JD Match CV | Mốc dự kiến |
| --- | --- | --- |
| AWS SAM và AWS CloudFormation | Đóng gói và triển khai hạ tầng theo mẫu SAM hiện có | Tuần 7–8 |
| AWS IAM | Cấp quyền triển khai và giới hạn quyền thực thi của Lambda với DynamoDB và S3 | Tuần 7–9 |
| AWS Lambda và Lambda Function URL | Chạy Node.js và phục vụ cả giao diện lẫn API qua một URL HTTPS | Tuần 8 |
| Amazon DynamoDB | Lưu tin tuyển dụng, tài khoản, phiên và hồ sơ ứng tuyển | Tuần 8–9 |
| Amazon S3 | Lưu CV PDF trong bucket riêng tư | Tuần 8–9 |
| Amazon CloudWatch | Theo dõi log, lỗi và thời gian xử lý của Lambda | Tuần 10 |
| AWS Budgets | Theo dõi ngân sách và gửi thông báo theo ngưỡng chi phí | Tuần 10 |

Lambda Function URL, DynamoDB và S3 đã có cấu hình trong mẫu SAM của dự án. CloudWatch và AWS Budgets là phần cấu hình vận hành dự kiến bổ sung. Nếu cần tên miền riêng sau demo, có thể đánh giá Amazon CloudFront, Amazon Route 53 và AWS Certificate Manager. [Mẫu SAM của dự án](../infra/template.yaml)

<a id="tuan-1"></a>

## Tuần 1 — Rà soát dự án và xác định phạm vi

### Mục tiêu

Chạy bản web cục bộ và ghi lại kết quả build, test.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Đọc cấu trúc frontend, backend và mẫu SAM**<br>• Đọc README và xác định lệnh chạy local<br>• Lần theo frontend, API và các mô-đun lưu trữ<br>• Đánh dấu dịch vụ đã có trong mẫu SAM |  |  | [Mã nguồn](../) |
| Thứ Ba | **Chạy build và bộ kiểm thử API**<br>• Kiểm tra phiên bản Node.js và chạy npm ci<br>• Chạy npm run build và npm test<br>• Ghi lại kết quả và lỗi môi trường nếu gặp |  |  | [README](../README.md) |
| Thứ Tư | **Thử luồng khách, ứng viên và HR**<br>• Mở web và tìm một tin mẫu với vai trò khách<br>• Đăng ký ứng viên và nộp PDF giả lập<br>• Mở hồ sơ từ tài khoản HR và ghi lại đường đi |  |  | [README](../README.md) |
| Thứ Năm | **Vẽ luồng dữ liệu từ web đến kho CV và hồ sơ**<br>• Vẽ đường đi của yêu cầu từ trình duyệt tới Node.js<br>• Chỉ rõ phần nào lưu SQLite và phần nào lưu tệp<br>• Đối chiếu với Lambda, DynamoDB và S3 trong mẫu SAM |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |
| Thứ Sáu | **Chốt phạm vi demo và tiêu chí nghiệm thu**<br>• Liệt kê luồng bắt buộc cho buổi demo<br>• Chọn dữ liệu giả lập dùng xuyên suốt<br>• Chốt điều kiện nghiệm thu cho từng vai trò |  |  | [FCJ](https://workshop-sample.awsfcaj.com/1-worklog/1.1-week1/) |

### Kết quả dự kiến

Sơ đồ hiện trạng và danh sách công việc ưu tiên.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-2"></a>

## Tuần 2 — Đăng nhập và phân quyền

### Mục tiêu

Xác nhận quyền của khách, ứng viên và HR trên giao diện lẫn API.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Lập ma trận quyền theo từng màn hình và API**<br>• Liệt kê thao tác của khách, ứng viên và HR<br>• Ghép từng thao tác với API tương ứng<br>• Ghi kỳ vọng cho cả tài khoản đúng quyền và sai quyền |  |  | [README](../README.md) |
| Thứ Ba | **Rà soát đăng ký, đăng nhập và đăng xuất của ứng viên**<br>• Thử đăng ký bằng email mẫu và đăng nhập lại<br>• Thử email trùng và mật khẩu sai<br>• Đăng xuất rồi tải lại trang cần phiên |  |  | [Mã nguồn](../) |
| Thứ Tư | **Kiểm tra thời hạn phiên và thuộc tính cookie HttpOnly**<br>• Kiểm tra cookie phiên trong trình duyệt<br>• Đối chiếu HttpOnly và thời hạn với backend<br>• Quan sát trạng thái sau khi phiên kết thúc |  |  | [Mã nguồn](../) |
| Thứ Năm | **Kiểm tra HR chỉ truy cập hồ sơ của tin mình sở hữu**<br>• Chuẩn bị hai tài khoản HR và hai tin thuộc hai chủ sở hữu<br>• Mở hồ sơ và CV của tin mình phụ trách<br>• Xác nhận ứng dụng từ chối hồ sơ của tin còn lại |  |  | [README](../README.md) |
| Thứ Sáu | **Sửa sai lệch và chạy lại bộ kiểm thử API**<br>• Chuyển các sai lệch thành bước tái hiện<br>• Sửa lỗi trong phạm vi luồng xác thực<br>• Chạy npm test và thử lại luồng đã sửa |  |  | [README](../README.md) |

### Kết quả dự kiến

Ma trận quyền và kết quả kiểm thử phiên đăng nhập.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-3"></a>

## Tuần 3 — Đăng và tra cứu tin tuyển dụng

### Mục tiêu

Ổn định luồng HR đăng tin và khách tìm việc.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Rà soát biểu mẫu đăng tin và trường bắt buộc**<br>• Tạo một tin với dữ liệu hợp lệ<br>• Bỏ trống lần lượt các trường bắt buộc<br>• So sánh thông báo của biểu mẫu với phản hồi API |  |  | [Mã nguồn](../) |
| Thứ Ba | **Xác định trường công khai và tiêu chí nội bộ**<br>• Liệt kê trường cần cho khách xem tin<br>• Tạo JD mẫu với tiêu chí nội bộ riêng<br>• Kiểm tra danh sách công khai và màn hình HR |  |  | [README](../README.md) |
| Thứ Tư | **Thử danh sách, tìm kiếm và chi tiết việc làm**<br>• Tìm tin bằng từ khóa có và không có kết quả<br>• Mở chi tiết một tin trực tiếp và từ danh sách<br>• Kiểm tra trạng thái giao diện nếu tin không còn tồn tại |  |  | [Mã nguồn](../) |
| Thứ Năm | **Kiểm tra API công khai chỉ trả các trường đã định**<br>• Xem phản hồi GET /api/jobs trong Network<br>• Đối chiếu các trường với danh sách công khai<br>• Xác nhận phản hồi không chứa tiêu chí nội bộ |  |  | [README](../README.md) |
| Thứ Sáu | **Thử lại toàn bộ luồng HR đăng tin đến khách mở chi tiết**<br>• Đăng tin mới từ phiên HR<br>• Mở danh sách bằng phiên khách và tìm tin vừa đăng<br>• Lưu ảnh giao diện và dữ liệu mẫu để dùng lại |  |  | [README](../README.md) |

### Kết quả dự kiến

Tin tuyển dụng mẫu và kiểm thử trường dữ liệu công khai.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-4"></a>

## Tuần 4 — Nộp CV và theo dõi hồ sơ

### Mục tiêu

Ổn định luồng ứng viên gửi PDF và xem hồ sơ của mình.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Chuẩn bị PDF mẫu hợp lệ, sai định dạng và vượt 3 MB**<br>• Tạo PDF có văn bản và PDF vượt 3 MB<br>• Chuẩn bị tệp sai định dạng với nội dung giả lập<br>• Ghi kỳ vọng xử lý cho từng mẫu |  |  | [README](../README.md) |
| Thứ Ba | **Kiểm tra UI và API khi gửi CV hợp lệ**<br>• Mở tin đang nhận hồ sơ<br>• Đăng nhập ứng viên và gửi PDF hợp lệ<br>• Kiểm tra hồ sơ mới trên màn hình theo dõi |  |  | [Mã nguồn](../) |
| Thứ Tư | **Thử các trường hợp PDF sai định dạng hoặc quá dung lượng**<br>• Thử tệp có đuôi sai và PDF vượt giới hạn<br>• Đối chiếu thông báo trên UI với mã phản hồi<br>• Kiểm tra danh sách hồ sơ sau mỗi lần gửi thất bại |  |  | [README](../README.md) |
| Thứ Năm | **Kiểm tra ứng viên chỉ xem được hồ sơ của mình**<br>• Tạo hai ứng viên với hồ sơ riêng<br>• Đổi phiên và kiểm tra danh sách của từng tài khoản<br>• Đối chiếu mã hồ sơ hiển thị với dữ liệu mẫu |  |  | [README](../README.md) |
| Thứ Sáu | **Chạy lại luồng ứng tuyển với dữ liệu mẫu**<br>• Chạy lại từ bước mở JD đến xem hồ sơ<br>• Thử trạng thái tải và phản hồi lỗi khi gửi<br>• Lưu bảng kết quả theo từng tệp mẫu |  |  | [Mã nguồn](../) |

### Kết quả dự kiến

Bộ hồ sơ mẫu và kết quả kiểm thử nộp CV.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-5"></a>

## Tuần 5 — Đối chiếu CV với tiêu chí JD

### Mục tiêu

Kiểm tra trích xuất văn bản và bằng chứng theo từng tiêu chí.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Lập bộ CV mẫu gồm PDF có chữ, PDF scan và PDF lỗi**<br>• Chuẩn bị CV có chữ, CV scan và PDF lỗi<br>• Ghi các câu bằng chứng có sẵn trong CV có chữ<br>• Chọn một JD chung để so sánh |  |  | [README](../README.md) |
| Thứ Ba | **Đo kết quả trích văn bản từ PDF có chữ**<br>• Chạy luồng trích văn bản với PDF mẫu<br>• Đối chiếu đầu ra với đoạn gốc trong PDF<br>• Ghi các đoạn bị mất hoặc xuống dòng bất thường |  |  | [Mã nguồn](../) |
| Thứ Tư | **So sánh các đoạn trích với tiêu chí của JD mẫu**<br>• Tạo tiêu chí JD có bằng chứng rõ và tiêu chí thiếu bằng chứng<br>• Xem đoạn trích ứng với từng tiêu chí<br>• Ghi kết quả kỳ vọng và kết quả quan sát |  |  | [Mã nguồn](../) |
| Thứ Năm | **Thử từ khóa thiếu ngữ cảnh và luồng xem thủ công với PDF scan**<br>• Thử một CV có từ khóa nhưng thiếu ngữ cảnh<br>• Mở CV scan và kiểm tra luồng HR xem thủ công<br>• Lưu minh chứng cho hai trường hợp |  |  | [README](../README.md) |
| Thứ Sáu | **Ghi lại sai lệch và điều chỉnh logic đối chiếu nếu cần**<br>• Xác định sai lệch cần sửa trước demo<br>• Điều chỉnh logic nếu bộ mẫu cho thấy lỗi lặp lại<br>• Chạy lại bộ mẫu và so sánh kết quả trước sau |  |  | [Mã nguồn](../) |

### Kết quả dự kiến

Bảng đối chiếu CV mẫu có bằng chứng và trường hợp cần HR xác nhận.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-6"></a>

## Tuần 6 — Duyệt hồ sơ và chạy thử đầu cuối

### Mục tiêu

Hoàn thiện luồng HR xem bằng chứng và cập nhật trạng thái.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Kiểm tra bảng hồ sơ và chi tiết bằng chứng**<br>• Chọn một tin đã có nhiều hồ sơ mẫu<br>• Xem danh sách hồ sơ và mở chi tiết từng hồ sơ<br>• Đối chiếu bằng chứng trên UI với CV gốc |  |  | [Mã nguồn](../) |
| Thứ Ba | **Thử mở CV bằng tài khoản HR có quyền**<br>• Mở CV từ hồ sơ thuộc tin của HR<br>• Kiểm tra tệp tải về trùng với tệp mẫu<br>• Xem thông báo khi tệp không còn khả dụng |  |  | [README](../README.md) |
| Thứ Tư | **Kiểm tra cập nhật trạng thái và giao diện theo dõi của ứng viên**<br>• Chọn một trạng thái mới trong luồng duyệt<br>• Tải lại màn hình HR để kiểm tra trạng thái đã lưu<br>• Đăng nhập ứng viên và đối chiếu trạng thái hiển thị |  |  | [Mã nguồn](../) |
| Thứ Năm | **Chạy kịch bản đầy đủ bằng tài khoản mẫu cho từng vai trò**<br>• Chạy từ đăng tin tới nộp và duyệt CV<br>• Ghi lại tài khoản, dữ liệu mẫu và từng bước kiểm tra<br>• Đánh dấu điểm chưa đạt để sửa trước khi chuyển sang AWS |  |  | [README](../README.md) |
| Thứ Sáu | **Tổng hợp lỗi và chạy lại build, test sau khi sửa**<br>• Ưu tiên các lỗi ảnh hưởng luồng demo<br>• Chạy lại build và kiểm thử sau khi sửa<br>• Lưu kịch bản demo local đã kiểm tra |  |  | [README](../README.md) |

### Kết quả dự kiến

Kịch bản demo cục bộ từ đăng tin đến duyệt CV.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-7"></a>

## Tuần 7 — Chuẩn bị triển khai AWS

### Mục tiêu

Xác thực cấu hình SAM và chuẩn bị quyền cho môi trường thử nghiệm.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Xác nhận AWS Region, tài khoản triển khai và cấu hình AWS CLI**<br>• Kiểm tra phiên bản AWS CLI và SAM CLI<br>• Kiểm tra danh tính hiện tại bằng aws sts get-caller-identity<br>• Ghi Region và tên dự kiến của stack thử nghiệm |  |  | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| Thứ Ba | **Rà soát AWS SAM và các tài nguyên CloudFormation sẽ tạo**<br>• Đọc từng tài nguyên và đầu ra trong infra/template.yaml<br>• Ghép Lambda, DynamoDB và S3 với luồng dữ liệu<br>• Xác định tham số cần chuẩn bị khi deploy |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |
| Thứ Tư | **Kiểm tra runtime role IAM chỉ có quyền cần thiết với DynamoDB và S3**<br>• Liệt kê thao tác mà Lambda thực hiện trên dữ liệu và tệp<br>• Đối chiếu tài nguyên đích và quyền trong SAM<br>• Rà soát riêng quyền của người triển khai stack |  |  | [IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| Thứ Năm | **Build frontend, đóng gói Lambda và kiểm tra mẫu SAM**<br>• Chạy npm run build và npm run package:aws<br>• Kiểm tra gói có frontend đã build và backend<br>• Chạy sam validate với mẫu hiện tại |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |
| Thứ Sáu | **Chuẩn bị tham số quản trị và dữ liệu demo cho môi trường AWS**<br>• Chuẩn bị email HR thử nghiệm và cách nhập mật khẩu<br>• Chọn tin và CV giả lập cho stack<br>• Ghi tên stack, Region và quy trình kiểm tra sau deploy |  |  | [README](../README.md) |

### Kết quả dự kiến

Gói Lambda, sơ đồ AWS và danh sách quyền triển khai.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-8"></a>

## Tuần 8 — Triển khai bản thử nghiệm trên AWS

### Mục tiêu

Mở web qua Lambda Function URL và kiểm tra kết nối tới kho dữ liệu AWS.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Triển khai stack SAM bằng CloudFormation**<br>• Chạy quy trình sam deploy có hướng dẫn<br>• Theo dõi CloudFormation Events tới khi stack ổn định<br>• Ghi lại đầu ra FunctionUrl và tên tài nguyên thử nghiệm |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |
| Thứ Ba | **Mở HTTPS Function URL và thử web, API cùng nguồn**<br>• Mở Function URL bằng HTTPS trên trình duyệt<br>• Kiểm tra tài nguyên tĩnh và GET /api/jobs<br>• Đăng nhập rồi kiểm tra cookie phiên trên URL đó |  |  | [Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-urls.html) |
| Thứ Tư | **Kiểm tra ghi và đọc tin tuyển dụng, tài khoản, phiên và hồ sơ trong DynamoDB thông qua ứng dụng**<br>• Tạo tin, ứng viên và hồ sơ bằng giao diện<br>• Đối chiếu bản ghi tương ứng trên DynamoDB với dữ liệu mẫu<br>• Tải lại web để kiểm tra dữ liệu còn đọc được |  |  | [DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) |
| Thứ Năm | **Nộp CV mẫu vào S3 và kiểm tra HR xem CV qua ứng dụng**<br>• Nộp CV mẫu và đối chiếu đối tượng trong bucket S3<br>• Kiểm tra HR mở được PDF qua ứng dụng<br>• Xác nhận truy cập công khai trực tiếp bị từ chối |  |  | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) |
| Thứ Sáu | **Chạy lại kịch bản đầu cuối trên AWS và lưu kết quả**<br>• Chạy từ khách mở tin đến HR duyệt hồ sơ<br>• Kiểm tra ứng viên thấy trạng thái mới<br>• Lưu kết quả kiểm tra và URL demo thử nghiệm |  |  | [README](../README.md) |

### Kết quả dự kiến

Stack thử nghiệm và kết quả kiểm tra nhanh trên URL HTTPS.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-9"></a>

## Tuần 9 — Kiểm tra dữ liệu và quyền trên AWS

### Mục tiêu

Xác nhận quyền đọc CV và tính nhất quán của dữ liệu môi trường thử nghiệm.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Kiểm tra S3 Block Public Access và cấu hình mã hóa**<br>• Đối chiếu Block Public Access với mẫu SAM<br>• Kiểm tra trạng thái mã hóa bucket<br>• Lưu ảnh cấu hình sau khi triển khai |  |  | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) |
| Thứ Ba | **Thử HR truy cập CV thuộc tin của mình và kiểm tra từ chối với tin khác**<br>• Tạo hồ sơ cho hai tin thuộc hai HR thử nghiệm<br>• Thử mở từng hồ sơ bằng tài khoản được cấp quyền<br>• Kiểm tra ứng dụng từ chối khi đổi sang HR của tin khác |  |  | [README](../README.md) |
| Thứ Tư | **Kiểm tra hồ sơ vẫn truy xuất được qua các lần gọi Lambda**<br>• Tạo hồ sơ mẫu qua một yêu cầu<br>• Tải lại hồ sơ qua một phiên còn hiệu lực<br>• Đối chiếu bản ghi trước và sau khi đổi trạng thái |  |  | [DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) |
| Thứ Năm | **Kiểm tra hành vi khi phiên hết hạn và khi đọc tệp thất bại**<br>• Dùng phiên thử nghiệm hết hạn để xem phản hồi UI<br>• Mô phỏng thiếu tệp với một CV giả lập<br>• Kiểm tra thông báo và khả năng quay về màn hình phù hợp |  |  | [Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-urls.html) |
| Thứ Sáu | **Xác định thời hạn lưu CV thử nghiệm và cách dọn dữ liệu**<br>• Kiểm kê bản ghi và đối tượng phát sinh từ demo<br>• Chọn thời gian giữ dữ liệu thử nghiệm<br>• Ghi thứ tự dọn tệp, xác minh dữ liệu và dọn stack |  |  | [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html) |

### Kết quả dự kiến

Kết quả kiểm thử quyền S3, dữ liệu DynamoDB và vòng đời phiên.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-10"></a>

## Tuần 10 — Giám sát và theo dõi chi phí AWS

### Mục tiêu

Thêm khả năng theo dõi lỗi Lambda và chi phí của môi trường thử nghiệm.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Rà soát CloudWatch Logs và loại trường chứa nội dung CV hoặc thông tin phiên**<br>• Mở log group của Lambda<br>• Xem log khi gửi một CV giả lập<br>• Kiểm tra log chỉ ghi thông tin cần để chẩn đoán |  |  | [CloudWatch](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatch.html) |
| Thứ Ba | **Cấu hình thời hạn lưu log**<br>• Chọn thời hạn lưu cho môi trường thử nghiệm<br>• Áp dụng vào log group đúng stack<br>• Kiểm tra cấu hình sau khi cập nhật |  |  | [CloudWatch](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatch.html) |
| Thứ Tư | **Tạo cảnh báo cho Lambda Errors và theo dõi Duration**<br>• Xem Errors và Duration từ các lượt chạy mẫu<br>• Đặt ngưỡng cảnh báo lỗi phù hợp môi trường thử nghiệm<br>• Ghi nơi nhận thông báo và cách đọc metric |  |  | [CloudWatch](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatch.html) |
| Thứ Năm | **Tạo ngân sách trong AWS Budgets và cấu hình ngưỡng thông báo**<br>• Chọn mức ngân sách cho tài khoản thử nghiệm<br>• Thiết lập ngưỡng và người nhận thông báo<br>• Kiểm tra trạng thái ngân sách trong console |  |  | [Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) |
| Thứ Sáu | **Kiểm tra một lỗi có kiểm soát và ghi lại cách tra cứu log**<br>• Tạo một lỗi có kiểm soát bằng dữ liệu giả lập<br>• Đối chiếu thời điểm với log và biểu đồ lỗi<br>• Viết các bước từ cảnh báo tới log liên quan |  |  | [CloudWatch](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatch.html) |

### Kết quả dự kiến

Log có thời hạn lưu, cảnh báo thử nghiệm và cấu hình theo dõi chi phí.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-11"></a>

## Tuần 11 — Nghiệm thu và diễn tập triển khai lại

### Mục tiêu

Xác nhận bản triển khai có thể cập nhật và phục hồi trước buổi demo.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Kiểm tra giao diện và API bằng các tài khoản mẫu trên AWS**<br>• Mở URL trên trình duyệt mới<br>• Chạy thử các vai trò theo checklist<br>• Ghi lỗi còn lại kèm bước tái hiện |  |  | [README](../README.md) |
| Thứ Ba | **Thử cập nhật stack từ gói build mới**<br>• Đóng gói phiên bản đã qua build và test<br>• Cập nhật stack và theo dõi CloudFormation Events<br>• Kiểm tra lại URL, API và hồ sơ mẫu |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |
| Thứ Tư | **Diễn tập quay về gói build trước trên môi trường thử nghiệm**<br>• Chuẩn bị gói đã kiểm thử ở lần triển khai trước<br>• Diễn tập triển khai lại gói đó trên stack thử nghiệm<br>• Xác nhận dữ liệu mẫu và luồng chính vẫn truy cập được |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |
| Thứ Năm | **Xem lại lỗi, độ trễ và chi phí ghi nhận**<br>• Đọc log và metric của lần diễn tập<br>• Kiểm tra thời gian phản hồi ở luồng nộp CV<br>• Đối chiếu số liệu chi phí đang có với ngân sách |  |  | [CloudWatch](https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatch.html) |
| Thứ Sáu | **Chốt bản demo và danh sách hạng mục mở rộng sau demo**<br>• Xác định phiên bản dùng cho demo<br>• Chốt tài khoản và dữ liệu giả lập<br>• Ghi hạng mục tên miền riêng vào phần mở rộng nếu cần |  |  | [Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) |

### Kết quả dự kiến

Biên bản nghiệm thu và hướng dẫn cập nhật hoặc quay về gói đã kiểm thử.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._

<a id="tuan-12"></a>

## Tuần 12 — Demo và bàn giao

### Mục tiêu

Trình bày web chạy trên AWS và hoàn thiện báo cáo thực tập.

### Công việc theo ngày

| Ngày | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | **Hoàn thiện sơ đồ AWS và tài liệu triển khai**<br>• Vẽ sơ đồ trình duyệt, Lambda, DynamoDB và S3<br>• Ghi tham số, lệnh deploy và nơi tra cứu log<br>• Đối chiếu tài liệu với stack demo |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |
| Thứ Ba | **Chạy thử kịch bản demo với CV giả lập**<br>• Dùng bộ CV giả lập diễn tập toàn bộ kịch bản<br>• Kiểm tra phiên đăng nhập và trạng thái hồ sơ trước buổi demo<br>• Chuẩn bị ảnh minh chứng cho từng luồng |  |  | [README](../README.md) |
| Thứ Tư | **Trình bày luồng khách, ứng viên và HR trên URL AWS**<br>• Mở JD từ góc nhìn khách<br>• Nộp CV rồi chuyển sang phiên HR để xem bằng chứng và cập nhật trạng thái<br>• Quay lại tài khoản ứng viên để xem kết quả |  |  | [Lambda](https://docs.aws.amazon.com/lambda/latest/dg/lambda-urls.html) |
| Thứ Năm | **Lưu kết quả thực tế, ảnh minh chứng và phản hồi**<br>• Điền ngày thực hiện và kết quả đã quan sát<br>• Gắn ảnh hoặc log đã loại thông tin cá nhân<br>• Ghi phản hồi và việc cần theo dõi |  |  | [FCJ](https://workshop-sample.awsfcaj.com/1-worklog/1.1-week1/) |
| Thứ Sáu | **Bàn giao hướng dẫn vận hành, cập nhật và dọn stack thử nghiệm khi kết thúc**<br>• Bàn giao vị trí mã nguồn, mẫu SAM và lệnh cập nhật<br>• Ghi cách kiểm tra log, chi phí và dữ liệu sau khi cập nhật<br>• Bàn giao thứ tự dọn môi trường thử nghiệm khi kết thúc |  |  | [SAM](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) |

### Kết quả dự kiến

URL demo, tài liệu bàn giao và nhật ký 12 tuần có minh chứng.

### Kết quả thực tế và minh chứng

_Điền cuối tuần._


