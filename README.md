# JD Match CV

Ứng dụng tuyển dụng cho khách xem việc làm, ứng viên nộp CV và HR đăng tin, duyệt hồ sơ theo tiêu chí nội bộ.

## Intermediate V2 — phạm vi bàn giao

Theo yêu cầu bàn giao ngày30/11/2026, `main` nhận checkpoint hiện tại, gồm CV library, hồ sơ xem/sửa, phân trang, thông báo và sáng/tối. Basic `46b4cdc364d4c6ca5a45c35833592233874ee34b` giữ tại `backup/basic-before-intermediate`; xem [ADR0021](docs/adr/0021-main-handoff-checkpoint.md). Đây là bản đang phát triển, chưa nghiệm thu toàn bộ Intermediate. Bản AWS vẫn ở [rollout đã duyệt30/11](docs/AWS_ROLLOUT_2026-11-30.md), chưa có các chỉnh sửa R54/R55; authenticated CV/HR/worker cloud chưa nghiệm thu end-to-end. NLP/semantic/ML nâng cao nằm trong Future Development.

### Chạy nhanh sau khi nhận code

Cài Node.js22.13+; bản này đã kiểm tra bằng22.23.5. Không cần tài khoản AWS để chạy local:

```powershell
git clone --branch main https://github.com/HauTrungThanh/JD-Match-Cv.git
cd JD-Match-Cv
npm.cmd ci --ignore-scripts
npm.cmd run demo
```

Mở [http://127.0.0.1:4175/](http://127.0.0.1:4175/), chọn **Đăng nhập → Ứng viên demo / Nhà tuyển dụng demo**. Demo tự tạo dữ liệu giả và tài khoản riêng trên máy nhận; CV/database/credentials từ máy tác giả không nằm trong Git. `npm run check` chạy lint, TypeScript, test và build; kết quả local gần nhất77tests đạt tại [R55](docs/verification/2026-11-30-r55-ui.md). GitHub Actions chỉ kiểm tra/đóng gói local, không triển khai AWS.

Website công khai: https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/

Đọc [yêu cầu V2 gồm frontend](docs/INTERMEDIATE_SPEC_V2.md), [phạm vi P0/P1/P2](docs/PROJECT_SCOPE.md), [roadmap Phase0–7](docs/ROADMAP.md), [audit Basic/Current/targets](docs/SYSTEM_AUDIT.md) và [evidence Worklog](docs/worklog/EVIDENCE_INDEX.md). Kết quả audit local:75tests, lint/types/build đạt; kiểm tra persistence bằng4process và browser desktop/tablet/mobile samples. Đây chưa là nghiệm thu toàn bộ Intermediate/AWS/model.

Database: SQLite cho dev/test local, DynamoDB là database nghiệp vụ cloud theo adapter/template, S3 lưu file private. Không có MongoDB integration; local/cloud không tự đồng bộ. Matching hiện là keyword/rubric cũ; engine4components/report/results/ranking V2 còn proposal, không gọi đã huấn luyện AI hoặc công bố Accuracy.

## Đặc tả và tiến độ phát triển

Đọc [điểm bắt đầu tài liệu](docs/README.md), [Master Prompt và giới hạn local-only](docs/PROJECT_SPEC.md), [roadmap](docs/REFACTORING_PLAN.md), [tiến độ có bằng chứng](docs/PROGRESS.md) và [ADR](docs/adr/README.md) trước khi thay đổi. `AGENTS.md` ghi quy trình tiếp tục giữa các phiên. Spec là mục tiêu dài hạn; tính năng planned chưa được coi đã triển khai.

**Các thay đổi mới mặc định chỉ local.** W62 đã triển khai theo phê duyệt riêng. Mọi deploy, seed/backfill hoặc thay đổi AWS tiếp theo cần kết quả kiểm thử, chi phí và phê duyệt mới. Hướng dẫn AWS không tự cấp quyền thực thi; push Git cần xác nhận riêng theo V2.

Local đã có thư viện CV PDF/DOCX, bản nháp JD xác nhận trước đăng, worker xử lý tài liệu, lịch sử ATS, operator riêng, thông báo/trao đổi theo đơn và cursor jobs có bound. W62 deploy code hiện có, nhưng document worker/provisioning operator/cursor GSI cloud chưa tích hợp; không bật tính năng Pending thiếu consumer. Xem [Phase9 lịch sử](docs/PHASE_9_REPORT.md), [rollout](docs/AWS_ROLLOUT_2026-11-30.md) và tiến độ để biết phạm vi kiểm chứng. OCR/CDN là future; rule-based matching V2 vẫn chưa có engine mới.

## Cấu trúc dự án

```text
frontend/
  public/           Ảnh và tệp tĩnh
  src/
    features/       Đăng nhập, ứng viên và nhà tuyển dụng
    shared/         Component, kiểu dữ liệu và API client dùng chung
    styles/         Stylesheet và token giao diện
backend/
  api.mjs           Điểm vào API và kiểm tra quyền
  index.mjs         Máy chủ chạy trên máy
  lambda.mjs        Điểm vào AWS Lambda
  review-worker.mjs Xử lý CV nền từ DynamoDB Streams
  matching/         Trích văn bản PDF và đối chiếu tiêu chí
  documents/        CV versions, private structured PDF và JD drafts có xác nhận
  storage/          SQLite và tệp cục bộ, hoặc DynamoDB và S3
  tests/            Kiểm thử tích hợp API
infra/              Mẫu triển khai AWS SAM
scripts/            Đóng gói ứng dụng cho Lambda
docs/               Tài liệu thiết kế giao diện
```

Frontend dùng React, TypeScript, Vite và CSS. Backend dùng Node.js. Hai phần dùng chung một `package-lock.json` ở gốc dự án. Xem thêm [quy ước giao diện](docs/DESIGN.md) và [nguồn ảnh](frontend/public/images/ATTRIBUTION.txt).

## Chạy trên máy

Cần Node.js 22.13 trở lên.

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd start
```

Mở [http://127.0.0.1:4174/](http://127.0.0.1:4174/). Khách xem tin trực tiếp. Ứng viên có thể tự đăng ký hoặc quay về tin đang xem sau khi đăng nhập. Máy chủ tạo thông tin đăng nhập HR cục bộ tại `.local/admin-access.txt` trong lần chạy đầu tiên. Tệp CV và dữ liệu SQLite nằm trong `.local/` và được loại khỏi mã nguồn và gói triển khai. Để dùng tài khoản HR khác cho một kho dữ liệu mới, cấu hình `JD_ADMIN_EMAIL` và `JD_ADMIN_PASSWORD` trước khi khởi động.

Chạy `npm test` để kiểm tra API. Nếu cổng 4174 đang được dùng, chạy `npm start -- --port 4175` rồi mở cổng 4175.

Chạy `npm run demo` để mở bản thử ở [cổng 4175](http://127.0.0.1:4175/#dang-nhap). Bản thử có 54 tin mẫu thuộc 8 công ty giả định, gồm 4 tin không yêu cầu kinh nghiệm. Hai nút đăng nhập nhanh dùng tài khoản và dữ liệu trong `.local/demo-ui/`. Liên kết đặt lại mật khẩu của bản demo được lưu trong `.local/demo-ui/reset-outbox/`.

Trang việc làm có bộ lọc vị trí tuyển dụng, địa điểm và kinh nghiệm, kết hợp với tìm kiếm. Danh sách hiển thị tối đa 5 hàng mỗi trang: 10 tin trên lưới hai cột, 5 tin trên màn hình một cột. Thay đổi tìm kiếm hoặc bộ lọc đưa kết quả về trang đầu. Trang công ty chỉ tìm theo tên hoặc lĩnh vực; không dùng các bộ lọc chi tiết việc làm.

HR sửa hồ sơ doanh nghiệp tại **Quản lý tuyển dụng → Thông tin công ty**. Các mục gồm lĩnh vực, giới thiệu, quy mô, địa chỉ và website HTTPS; có thể để trống mục chưa muốn công bố. Dữ liệu được lưu trong SQLite/DynamoDB, kiểm tra quyền sở hữu công ty và phiên bản để tránh ghi đè biểu mẫu cũ. Trang chi tiết công ty hiển thị phần giới thiệu, thông tin liên hệ và các tin đang tuyển. Dữ liệu giới thiệu của 8 công ty mẫu chỉ được khởi tạo trong demo; chỉnh sửa của HR được giữ lại qua các lần khởi động.

HR đổi logo tại **Quản lý tuyển dụng → Logo công ty**: chọn công ty mình quản lý, chọn ảnh PNG/JPG/WebP tối đa 5 MB, xem trước rồi lưu. Ảnh được giữ nguyên tỉ lệ và căn giữa trong PNG vuông 512 × 512 px. Máy chủ kiểm tra ảnh và quyền sở hữu trước khi lưu; logo dùng chung cho trang công ty và các tin của công ty đó. Công ty chưa có ảnh dùng chữ viết tắt với màu riêng. Dữ liệu logo cục bộ nằm trong `uploads/logos/` của thư mục dữ liệu đang chạy.

Avatar tròn cạnh tên tài khoản mở **Hồ sơ cá nhân**. HR cập nhật tên, số điện thoại và chức danh; ứng viên có thư viện nhiều CV riêng tư, đổi tên/đặt mặc định/thêm phiên bản và xem PDF hoặc tải DOCX. CV tối đa 3 MB; PDF tối đa 40 trang, DOCX text-only có giới hạn ZIP/XML, chưa OCR. Parser trả dữ liệu có bằng chứng và cảnh báo; đơn DOCX do HR xem thủ công. Khi nộp đơn có thể chọn CV đã lưu; đơn giữ đúng bản đã chọn. Xóa CV khỏi thư viện không xóa các phiên bản/đơn đã lưu. Gợi ý mặc định tắt, dùng CV mặc định và JD công khai; chưa phải kết quả xét tuyển hay hybrid model.

**Quản lý tuyển dụng → Đăng tin** có nhập JD text/PDF thành bản nháp riêng tư, lưu/chỉnh sửa và mở lại. HR kiểm tra biểu mẫu, nhập tiêu chí riêng rồi tích xác nhận trước khi đăng. Backend kiểm tra quyền công ty/revision, chặn publish chưa xác nhận; không thay ngày đăng khi chỉnh rubric. API nhập tay cũng cần `confirmed:true`. Xem [contracts](docs/API_DOCUMENTATION.md) và [báo cáo Phase2](docs/PHASE_2_REPORT.md).

Một công ty có thể có nhiều HR. Tại **Quản lý tuyển dụng → Quản lý HR**, tạo liên kết mời theo email, rồi gửi thủ công cho HR. Liên kết hết hạn sau 7 ngày; người nhận tạo tài khoản HR hoặc đăng nhập tài khoản HR hiện có để nhận lời mời. Thành viên có quyền dùng chung tin, tiêu chí, hồ sơ ứng tuyển, thông tin và logo của công ty; hồ sơ cá nhân vẫn tách riêng theo tài khoản.

## Luồng API và quyền

| Quyền | Luồng |
|---|---|
| Khách | `GET /api/jobs` chỉ trả các trường của tin công khai. |
| Ứng viên | Đăng nhập, gửi PDF tối đa 3 MB và xem các hồ sơ của tài khoản đang đăng nhập. |
| HR | `POST /api/admin/jobs` đăng tin kèm tiêu chí riêng. Các API hồ sơ và tải CV kiểm tra quyền sở hữu tin. |

`GET /api/companies` trả tên và logo công khai; `GET /api/admin/companies` chỉ trả công ty HR hiện tại quản lý. `POST /api/admin/companies/:id/logo` yêu cầu phiên HR, cùng nguồn và quyền sở hữu công ty. Ảnh được đọc qua URL có phiên bản `/api/company-logos/:id/:version`. Trên AWS, ảnh lưu dưới tiền tố `logos/` trong S3 private, metadata lưu ở DynamoDB; CV tiếp tục dùng tiền tố `cv/` riêng.

`PATCH /api/admin/companies/:id` cập nhật hồ sơ công ty, cần gửi các trường thông tin và `profileVersion` hiện tại. API công khai chỉ trả thông tin giới thiệu và logo, không trả chủ sở hữu hoặc tiêu chí chấm CV.

Máy chủ lấy vai trò từ phiên đăng nhập có cookie HttpOnly, kiểm tra nguồn yêu cầu thay đổi dữ liệu và giới hạn thử đăng nhập. Đăng ký công khai chỉ cấp vai trò ứng viên. Mật khẩu được băm bằng scrypt với salt riêng. Đường dẫn API có thể thấy trong trình duyệt, còn quyền và dữ liệu được kiểm tra phía máy chủ.

PDF có văn bản được trích xuất để tìm đoạn liên quan đến tiêu chí. Các từ khóa thiếu ngữ cảnh hiện ở trạng thái cần HR xác nhận. PDF scan hoặc tệp không trích xuất được chuyển sang xem thủ công. Nhà tuyển dụng chịu trách nhiệm xác minh bằng chứng và quyết định trạng thái tuyển dụng.

HR sở hữu tin có thể thêm, xóa hoặc điều chỉnh tiêu chí khi tin chưa có hồ sơ. Tổng trọng số là 100. Lần nộp CV thành công đầu tiên khóa phiên bản tiêu chí của tin. Hồ sơ nộp về sau sử dụng phiên bản đã khóa. Đợt tuyển dụng cần bộ tiêu chí khác dùng một tin riêng.

## Triển khai AWS

`infra/template.yaml` khai báo Lambda Function URL phục vụ React và API, DynamoDB lưu dữ liệu và phiên, S3 private lưu CV/logo. Khi `EnableAsyncReview=true`, DynamoDB Streams kích hoạt Lambda worker với role riêng; SQS nhận metadata lỗi hết retry và ba CloudWatch alarm theo dõi vận hành. Worker dùng snapshot tiêu chí, xử lý event trùng an toàn và không có Function URL.

Web AWS: https://rzknkxhn4fzh7jyinbmeckhtba0mwxmp.lambda-url.ap-southeast-1.on.aws/

Cần AWS CLI, SAM CLI và phiên đăng nhập có quyền triển khai. Xem [hướng dẫn triển khai, seed, chi phí giả định và dọn tài nguyên](docs/DEPLOY-AWS.md) cùng [kiến trúc bất đồng bộ và phục hồi hồ sơ](docs/AWS-ASYNC-REVIEW.md). Các bước dựng môi trường mới:

```powershell
npm.cmd run build
npm.cmd run package:aws
aws cloudformation deploy --template-file infra/artifacts.yaml --stack-name jd-match-cv-artifacts --region ap-southeast-1 --profile jdmatch-deploy
sam deploy --guided --template-file infra/template.yaml
```

Trong guided, chọn bucket artifact từ stack riêng, region/profile, `AdminEmail=hr.admin@jdmatch.example` và `EnableAsyncReview=true`. Template không nhận mật khẩu quản trị. Sau khi stack sẵn sàng, dùng `scripts/seed-aws.mjs` theo hướng dẫn để tạo tài khoản và tùy chọn dữ liệu giả; trước bước seed, Lambda chưa phục vụ được vì thiếu tài khoản khởi đầu. URL trong output `FunctionUrl` là địa chỉ HTTPS. Dữ liệu local và AWS được lưu riêng; không commit cache AWS hoặc file truy cập tài khoản web.

Để gửi email đặt lại mật khẩu khi triển khai, cấu hình `ResetEmailFrom` bằng địa chỉ gửi đã xác minh trên Resend và truyền khóa `ResetEmailKey` qua cấu hình triển khai bảo mật. Khi chạy Node.js cục bộ ngoài chế độ demo, dùng `JD_RESET_EMAIL_FROM` và `JD_RESET_EMAIL_KEY` nếu muốn gửi email thật. Liên kết đặt lại có hiệu lực 30 phút. Tùy chọn ghi nhớ đăng nhập giữ phiên tối đa 30 ngày.

## Đo sử dụng AWS và viết bài dự án

Phân tích 500 người đồng thời, tối ưu ảnh/cache/Brotli và kết quả GET trước/sau trên AWS: [PERFORMANCE-500.md](docs/PERFORMANCE-500.md). Có script đo asset tuần tự; chưa có thử tải 500 người. Quota Lambda hiện là 10; cần kế hoạch CDN/quota và phép thử được duyệt trước khi xác nhận năng lực phục vụ.

Xem [kịch bản, script, dự toán và hướng dẫn kết nối AWS](docs/measurement/README.md), [bản thảo bài tổng quan](docs/blog/du-an-jd-match-cv.md) và [đề cương ba bài chuyên sâu](docs/blog/ke-hoach-ba-bai.md). Dự án đã kết nối AWS ngày 29/11/2026; chưa chạy load test hoặc đối chiếu hóa đơn. Benchmark đồng bộ chặn stack bất đồng bộ vì chưa thu đủ mức dùng worker/stream/queue. Bảng giá và dự toán không thay thế dữ liệu sử dụng hoặc Billing.

## Quy trình nhánh theo phase

Mỗi phase dùng một nhánh riêng, không có `codex` trong tên. Hoàn thành các task/acceptance criteria, kiểm thử, cập nhật tài liệu rồi commit/push nhánh đó. Không tự merge main hoặc deploy AWS. Nếu main chưa tích hợp phase trước, phase sau kế thừa nhánh trước và ghi base rõ trong PROGRESS. Xem ADR0005.

| Nhánh | Phạm vi |
| --- | --- |
| `phase-0-system-audit` | Audit, đặc tả, gap analysis, kiến trúc, roadmap và ADR |
| `phase-1-business-rules` | Workflow, deadline eligibility, backend rubric scoring |

Tên nhánh các phase còn lại được chốt theo phạm vi trong roadmap khi bắt đầu phase đó.
