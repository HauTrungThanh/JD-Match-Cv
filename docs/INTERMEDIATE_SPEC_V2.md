# JD MATCH CV — INTERMEDIATE SYSTEM DEVELOPMENT V2

## 1. Project Context & Objectives

Hãy đóng vai trò Senior Software Architect, Full-stack Engineer, AWS Solutions Architect và Technical Lead chịu trách nhiệm tiếp tục phát triển đồ án JD Match CV của tôi.

Repository tham chiếu:

https://github.com/thaikhang113/cv_jd_mapping

Trước đó, chúng ta đã xây dựng Master Prompt với mục tiêu phát triển một Intelligent Recruitment & CV–JD Matching Platform có độ phức tạp cao.

Tuy nhiên, do giới hạn về thời gian, nguồn lực, dữ liệu và phạm vi đồ án, tôi muốn điều chỉnh hệ thống về cấp độ Intermediate.

Các mục tiêu chính:

- Đồng bộ lại codebase đang phát triển dở dang.
- Bảo toàn phiên bản backup ban đầu.
- Xây dựng hệ thống tuyển dụng hoàn chỉnh ở mức trung bình.
- Hoàn thiện nghiệp vụ frontend và backend.
- Xác định và triển khai database phù hợp.
- Xây dựng CV–JD Matching Engine không yêu cầu huấn luyện mô hình AI.
- Nâng cấp hạ tầng AWS từ Basic lên Intermediate.
- Chuẩn hóa Git repository.
- Chuẩn bị nội dung và bằng chứng phục vụ Worklog/Workblog 12 tuần.
- Giữ Master System làm định hướng phát triển tương lai.

Không tập trung vào việc sử dụng thật nhiều công nghệ. Ưu tiên tính hoàn chỉnh, ổn định, khả năng giải thích và khả năng triển khai thực tế.

## 2. Phân chia ba cấp độ hệ thống

### Level 1 — Basic System

Sử dụng phiên bản backup ban đầu trước khi triển khai Master Prompt.

Kiểm tra và ghi nhận:

- Chức năng hiện có.
- Technology stack.
- Frontend.
- Backend.
- Database thực tế nếu có.
- API.
- AWS infrastructure.
- Hạn chế kỹ thuật và nghiệp vụ.

Giữ nguyên bản backup làm baseline để đối chiếu.

Không chỉnh sửa trực tiếp bản backup.

### Level 2 — Intermediate System

Đây là phạm vi triển khai và nghiệm thu chính thức của đồ án.

Bao gồm:

- Modular Software Architecture.
- Database Persistence.
- Authentication & Authorization.
- Candidate Management.
- Recruiter Management.
- Basic Administration.
- CV Management.
- Job Management.
- Document Processing.
- Rule-based CV–JD Matching.
- Explainable Matching Score.
- Job Recommendation.
- Candidate Ranking.
- Application Tracking.
- AWS Serverless Infrastructure.
- Monitoring.
- Security.
- Testing.
- Technical Documentation.

Không yêu cầu huấn luyện mô hình NLP, Machine Learning hoặc Deep Learning.

### Level 3 — Master System

Giữ toàn bộ Master Prompt trước đó làm kiến trúc tham chiếu dài hạn.

Các chức năng chưa thực hiện phải được đưa vào Future Development.

Bao gồm:

- Advanced NLP.
- Pre-trained Language Models.
- Semantic Embeddings.
- Sentence Transformers.
- Model Fine-tuning.
- Machine Learning Training.
- Deep Learning.
- Vector Database.
- Semantic Search.
- Generative AI.
- Amazon Bedrock.
- Amazon SageMaker.
- Advanced Recommendation System.
- Enterprise ATS.
- Enterprise Multi-tenant Architecture.
- Advanced Distributed Processing.
- Advanced Model Evaluation.

Không mô tả những chức năng dự kiến như thể đã được triển khai.

Master System là định hướng nghiên cứu và phát triển, không phải phạm vi bắt buộc của phiên bản hiện tại.

## 3. Phase 0 — System Audit & Reconciliation

Hiện tại codebase đang được chỉnh sửa dở dang theo Master Prompt nên có khả năng xuất hiện inconsistency, conflict và technical debt.

Tạm dừng bổ sung các chức năng mới.

### Kiểm tra Git

Rà soát:

- Git status.
- Branches.
- Git history.
- Git remotes.
- Uncommitted changes.
- Untracked files.
- Staged changes.
- Merge conflicts.
- Backup versions.
- Các module Master đang phát triển dở dang.

Tạo checkpoint an toàn trước khi thay đổi code.

Không tự ý reset hard, force push, xóa branch, ghi đè backup hoặc làm mất thay đổi chưa commit.

### Kiểm tra hệ thống

Rà soát:

- Frontend components.
- Backend services.
- API routes.
- Database connections.
- Data models.
- Authentication.
- Authorization.
- Environment variables.
- Dependencies.
- AWS configurations.
- Deployment scripts.
- Mock data.
- Hardcoded business logic.
- Build errors.
- Incomplete features.
- Duplicate modules.
- Technical documentation.

Xác định các trường hợp frontend, backend, database và infrastructure không đồng nhất.

### Reconciliation Matrix

Tạo bảng đối chiếu:

- Basic Implementation.
- Current Implementation.
- Intermediate Target.
- Master Target.
- Existing Issues.
- Required Changes.
- Priority.
- Dependencies.
- Acceptance Criteria.

Phân loại từng thành phần:

- KEEP.
- FIX.
- REFACTOR.
- COMPLETE.
- ADD.
- DEFER.
- REMOVE.

Không xóa các chức năng nâng cao đang hoạt động tốt nếu chúng không gây ảnh hưởng đáng kể đến phạm vi Intermediate.

Đối với module Master chưa hoàn thành, ưu tiên cô lập hoặc vô hiệu hóa an toàn thay vì xóa bỏ tùy tiện.

### Stability Gate

Trước khi phát triển tính năng mới:

- Frontend phải build được.
- Backend phải khởi chạy được.
- API contracts phải đồng nhất.
- Data models phải nhất quán.
- Database phải được xác định.
- Các dependency conflicts phải được xử lý.
- Có regression test baseline.
- Những blocker chưa giải quyết phải được ghi nhận.

Không tự động rollback toàn bộ hệ thống về phiên bản Basic.

## 4. Scope Management

### P0 — Must-have

Yêu cầu bắt buộc của Intermediate:

- Authentication.
- Candidate, Recruiter và Admin ở mức cơ bản.
- Role-based Access Control.
- Database Persistence.
- Job Management.
- CV Upload.
- CV Text Extraction.
- Structured CV Data.
- JD Management.
- Rule-based Matching Engine.
- Matching Score Breakdown.
- Matched Skills.
- Missing Skills.
- Candidate Ranking.
- Basic Job Recommendation.
- Application Management.
- Secure File Storage.
- AWS Deployment.
- Error Handling.
- Logging.
- Testing.
- Documentation.

### P1 — Should-have

Chỉ triển khai khi P0 ổn định:

- JD Document Parsing.
- Skill Taxonomy và Skill Aliases.
- TF-IDF + Cosine Similarity.
- CV Improvement Suggestions.
- Asynchronous Processing.
- Amazon SQS.
- Lambda Worker.
- Dead Letter Queue.
- Processing Status.
- Application Status History.
- CloudWatch Alarms.
- AWS Budgets.
- Basic Infrastructure as Code.
- Automated Build and Testing.

TF-IDF là phương pháp thống kê văn bản tùy chọn, không yêu cầu huấn luyện mô hình dự đoán.

### P2 — Future Development

- NLP Model Training.
- Semantic Matching.
- Sentence Transformers.
- Fine-tuning.
- Pre-trained Embedding Models.
- LLM Integration.
- Generative AI.
- Vector Search.
- Amazon Bedrock.
- Amazon SageMaker.
- Advanced OCR.
- Advanced Recommendation Algorithms.
- Enterprise ATS.
- Microservices.
- Distributed AI Processing.

Không triển khai P2 nếu không có yêu cầu mới.

## 5. Database Verification & Selection

Hiện tại chưa xác định chính xác database của phiên bản Basic và Current.

Không được giả định hệ thống đã có database hoạt động chỉ vì trong repository tồn tại database configuration hoặc dependency.

Kiểm tra:

- Database drivers.
- Connection strings.
- Environment variables.
- Data access layer.
- Persistence logic.
- JSON files.
- Local Storage.
- Mock data.
- Seed data.
- AWS resources.
- Local và cloud environments.

Thực hiện kiểm tra persistence bằng dữ liệu thử nghiệm an toàn để xác minh dữ liệu vẫn tồn tại sau khi ứng dụng restart hoặc redeploy.

Đánh giá các lựa chọn:

- Database hiện tại.
- Amazon DynamoDB.
- MongoDB Atlas.
- Relational Database nếu phù hợp.

Tiêu chí lựa chọn:

- Compatibility.
- Migration effort.
- Access patterns.
- Query requirements.
- AWS integration.
- Cost.
- Security.
- Maintainability.
- Learning value.

Nếu hệ thống chưa có database ổn định, ưu tiên đánh giá DynamoDB vì phù hợp với AWS Serverless.

Nếu MongoDB đã hoạt động tốt, cân nhắc tiếp tục sử dụng thay vì migration không cần thiết.

Không sử dụng đồng thời MongoDB và DynamoDB nếu không có nhu cầu thực tế.

Chỉ lựa chọn một database nghiệp vụ chính.

Tạo Architecture Decision Record giải thích lý do lựa chọn.

Các nhóm dữ liệu tối thiểu:

- Users.
- Companies.
- Candidate Profiles.
- CVs.
- Jobs.
- Applications.
- Matching Results.
- Processing Tasks nếu cần.

File CV và JD gốc được lưu trong private object storage. Database lưu metadata và dữ liệu đã trích xuất.

Mọi migration quan trọng phải có backup, rollback strategy và được xác nhận trước khi thực hiện.

## 6. Frontend & Business Logic Audit

Giữ nguyên design system hiện tại.

Không redesign toàn bộ giao diện.

Kiểm tra từng màn hình về:

- Business purpose.
- API integration.
- Data source.
- Validation.
- Authentication.
- Authorization.
- Loading state.
- Empty state.
- Error state.
- Responsive layout.
- Business exceptions.

Không đánh giá frontend đã hoàn chỉnh chỉ dựa trên giao diện.

### Candidate Workflow

Register → Login → Upload CV → CV Processing → Browse Jobs → View Matching Result → Apply → Track Application.

Xử lý các tình huống:

- Chưa có CV.
- Có nhiều CV.
- CV không đúng định dạng.
- CV bị lỗi.
- CV đang được xử lý.
- CV không có đủ thông tin.
- CV được chỉnh sửa sau khi ứng tuyển.
- Tin tuyển dụng hết hạn.
- Tin tuyển dụng bị đóng.
- Ứng tuyển trùng.
- Rút hồ sơ ứng tuyển.
- API hoặc database xảy ra lỗi.

Bảo toàn lịch sử CV đã nộp thông qua snapshot hoặc version reference phù hợp.

### Recruiter Workflow

Login → Manage Company → Create JD → Publish Job → Receive Applications → Review Matching Results → Rank Candidates → Update Application Status.

Xử lý:

- JD thiếu thông tin bắt buộc.
- Hạn tuyển dụng không hợp lệ.
- Salary range không hợp lệ.
- Không yêu cầu kinh nghiệm.
- Không có ứng viên.
- JD được chỉnh sửa sau khi publish.
- Matching result đã cũ.
- Tin tuyển dụng đã đóng.
- Recruiter truy cập dữ liệu không thuộc quyền sở hữu.
- Trạng thái ứng tuyển không hợp lệ.

### Admin Workflow

Giữ phạm vi vừa phải:

- Quản lý người dùng.
- Quản lý tin tuyển dụng.
- Quản lý trạng thái tài khoản.
- Theo dõi hoạt động hệ thống.
- Dashboard cơ bản nếu phù hợp.

### Bảo toàn các yêu cầu UI trước đó

Trang chi tiết việc làm:

- Hạn nộp hồ sơ cùng hàng với tên công ty.
- Căn phải, phía trên thẻ Kinh nghiệm.
- Ngày đăng tin theo định dạng DD/MM/YYYY trong phần Thông tin chung.

Trang danh sách việc làm:

- Hiển thị chính xác "Kinh nghiệm: Không yêu cầu".
- Không bỏ tiền tố "Kinh nghiệm:".
- Hiển thị "Đăng hôm nay", "Đăng 1 ngày trước" hoặc "Đăng N ngày trước".
- Tính toán dựa trên ngày đăng thực tế.
- Sử dụng múi giờ Asia/Ho_Chi_Minh.
- Giữ nguyên bố cục và phong cách hiện tại.

## 7. Document Processing Without Model Training

Không triển khai pipeline huấn luyện mô hình NLP.

Sử dụng các phương pháp xử lý tài liệu truyền thống.

Pipeline:

Document Upload → File Validation → Secure Storage → Text Extraction → Text Cleaning → Rule-based Information Extraction → Structured Data → Matching.

### CV Processing

Hỗ trợ:

- PDF.
- DOCX.
- Text extraction.
- Regular Expression.
- Dictionary-based extraction.
- Keyword extraction.
- Section detection cơ bản.
- Skill extraction.
- Experience extraction.
- Education extraction cơ bản.
- Contact information extraction.

Có thể sử dụng các thư viện phù hợp với technology stack hiện tại.

Không bắt buộc xây dựng Named Entity Recognition Model.

Không bắt buộc sử dụng spaCy model hoặc mô hình transformer.

Nếu PDF là tài liệu scan nhưng chưa hỗ trợ OCR, thông báo rõ hạn chế và hướng dẫn người dùng tải tài liệu có văn bản.

Không trả về dữ liệu giả khi không thể phân tích.

### JD Processing

Bắt buộc hỗ trợ nhập JD thủ công với structured fields.

Bao gồm:

- Job title.
- Responsibilities.
- Required skills.
- Preferred skills.
- Required experience.
- Location.
- Work mode.
- Salary.
- Employment type.
- Benefits.
- Application deadline.

Upload và tự động phân tích tài liệu JD là tính năng P1.

Cho phép recruiter kiểm tra và xác nhận thông tin trước khi publish.

### Skill Dictionary

Sử dụng danh mục kỹ năng có thể mở rộng.

Ví dụ:

- AWS và Amazon Web Services.
- JS và JavaScript.
- React.js và React.
- K8s và Kubernetes.
- PostgreSQL và Postgres.

Không cần xây dựng mô hình NLP để chuẩn hóa những trường hợp này.

Áp dụng normalization và keyword boundaries để hạn chế nhận diện sai, đặc biệt với các kỹ năng ngắn như C, R và Go.

Không tự suy diễn kỹ năng không tồn tại trong hồ sơ.

## 8. CV–JD Matching Engine Without Model Training

Matching Engine là thành phần hỗ trợ đánh giá mức độ phù hợp giữa CV và JD, không phải mô hình AI được huấn luyện.

Sử dụng:

- Rule-based Matching.
- Keyword Matching.
- Skill Dictionary.
- Skill Normalization.
- Set Intersection.
- Weighted Scoring.

Thiết kế matching engine thành module độc lập với frontend và API routes.

### Baseline scoring đề xuất

- Required Skills: 50%.
- Experience: 25%.
- Preferred Skills: 15%.
- Location & Work Mode: 10%.

Total Matching Score = Required Skill Score + Experience Score + Preferred Skill Score + Location Score.

Đây là bộ trọng số đề xuất cho Intermediate, không phải công thức gốc của repository tham chiếu và không được mặc định là tối ưu về mặt thực nghiệm.

Nếu hệ thống hiện tại đã có matching engine hoạt động ổn định, hãy đánh giá khả năng tái sử dụng trước khi thay đổi.

### Required Skills

Tính tỷ lệ kỹ năng bắt buộc được đáp ứng.

Trả về:

- Required skills.
- Matched skills.
- Missing skills.
- Evidence nếu có.

### Experience

So sánh kinh nghiệm được xác định từ CV với yêu cầu của JD.

Xử lý:

- JD không yêu cầu kinh nghiệm.
- CV thiếu dữ liệu.
- Khoảng thời gian làm việc chồng lấn.
- Công việc đang làm.
- Kinh nghiệm dưới mức yêu cầu.

Không hardcode năm hiện tại.

Không đánh đồng dữ liệu chưa xác định với việc ứng viên không có kinh nghiệm.

### Preferred Skills

Tính mức độ đáp ứng các kỹ năng ưu tiên.

Phân biệt với kỹ năng bắt buộc.

Không phạt ứng viên vì JD không khai báo preferred skills.

### Location & Work Mode

So sánh:

- Candidate location.
- Job location.
- Onsite.
- Hybrid.
- Remote.
- Work preferences nếu người dùng cung cấp.

Không giả định thông tin chưa được cung cấp.

### Missing Data Policy

Xây dựng quy tắc thống nhất cho các tiêu chí không áp dụng hoặc chưa có dữ liệu.

Nếu một tiêu chí không được yêu cầu trong JD, có thể loại tiêu chí đó khỏi tổng trọng số và chuẩn hóa lại các tiêu chí còn áp dụng.

Nếu dữ liệu CV bị thiếu, phải ghi nhận là Unknown hoặc Insufficient Data, không tự động coi là đáp ứng yêu cầu.

Không trả về điểm đáng tin cậy giả tạo khi dữ liệu quá thiếu.

Kết quả cần thể hiện mức độ đầy đủ dữ liệu và các cảnh báo phù hợp.

### Explainable Matching Result

Trả về:

- Overall score.
- Score breakdown.
- Matched required skills.
- Missing required skills.
- Matched preferred skills.
- Experience comparison.
- Location compatibility.
- Data completeness.
- Warnings.
- Improvement suggestions.
- Algorithm version.
- Configuration version.
- Matched at.

Không sử dụng tuổi, giới tính, ảnh chân dung, tôn giáo hoặc các thuộc tính cá nhân không liên quan đến công việc để tính điểm.

Không sử dụng điểm matching làm căn cứ duy nhất để tự động loại ứng viên.

### Optional Text Similarity

TF-IDF + Cosine Similarity có thể được bổ sung nếu:

- Không làm tăng đáng kể độ phức tạp.
- Không ảnh hưởng tiến độ P0.
- Có thể kiểm thử.
- Mang lại giá trị rõ ràng.

Nếu bổ sung, phải xác định lại cấu hình trọng số, tổng điểm và phiên bản thuật toán.

Không bắt buộc triển khai.

Semantic Embeddings, Transformer Models và AI-based Matching được chuyển sang Future Development.

## 9. Evaluation Without Model Training

Không yêu cầu training dataset, validation dataset, training pipeline, GPU hoặc hyperparameter tuning.

Thay vào đó, xây dựng bộ test cases nhỏ bằng CV và JD tổng hợp hoặc đã được ẩn danh.

Ví dụ:

- CV đáp ứng toàn bộ kỹ năng.
- CV thiếu một phần kỹ năng.
- CV không đáp ứng kỹ năng.
- JD không yêu cầu kinh nghiệm.
- CV thiếu dữ liệu kinh nghiệm.
- JD không có preferred skills.
- Remote job.
- CV có skill aliases.
- CV rỗng hoặc không hợp lệ.

Đánh giá:

- Correctness of scoring.
- Score boundaries.
- Ranking consistency.
- Skill extraction correctness.
- Missing data handling.
- Processing latency.
- Reproducibility.
- Explainability.

Có thể bổ sung đánh giá Precision, Recall, F1-score hoặc Precision@K nếu có đủ dữ liệu được gán nhãn và phương pháp đánh giá phù hợp.

Không bắt buộc xây dựng benchmark nghiên cứu quy mô lớn.

Không đánh đồng Matching Score với Accuracy.

Không tạo số liệu đánh giá giả.

Trong báo cáo đồ án, sử dụng thuật ngữ Rule-based CV–JD Matching hoặc Hybrid Weighted Matching nếu phù hợp với implementation thực tế.

Không tuyên bố hệ thống đã huấn luyện mô hình AI.

## 10. Recruitment Workflow

Hoàn thiện Applicant Tracking System ở mức cơ bản.

Job statuses:

- Draft.
- Published.
- Closed.
- Expired.

Application statuses:

- Applied.
- Shortlisted.
- Interviewing.
- Offered.
- Hired.
- Rejected.
- Withdrawn.

Xây dựng các status transitions hợp lệ.

Kiểm tra quyền tại backend.

Đảm bảo:

- Không ứng tuyển vào tin hết hạn.
- Không ứng tuyển vào tin đã đóng.
- Không tạo đơn ứng tuyển trùng ngoài quy tắc nghiệp vụ.
- Không truy cập CV trái phép.
- Không thay đổi lịch sử hồ sơ đã nộp.
- Không tự động tuyển dụng hoặc loại ứng viên dựa hoàn toàn vào matching score.

Messaging, interview scheduling, email automation và recruitment analytics nâng cao được đưa vào Future Development nếu chưa triển khai.

## 11. AWS Infrastructure — Intermediate Scope

Kiểm tra hạ tầng thực tế của Basic System và Current System.

Xác định:

- AWS region.
- Frontend hosting.
- API endpoint.
- Lambda Function URL.
- API Gateway nếu có.
- Database.
- S3 buckets.
- IAM roles.
- CloudWatch.
- Deployment method.
- Chi phí hiện tại nếu có quyền truy cập.

Không giả định các dịch vụ đã được triển khai khi chưa kiểm tra.

### Core AWS Services

Ưu tiên:

- AWS Lambda — Backend API.
- Amazon S3 — Secure CV/JD Storage.
- DynamoDB hoặc database phù hợp — Data Persistence.
- AWS IAM — Resource Authorization.
- Amazon CloudWatch — Logging and Monitoring.
- AWS Budgets — Cost Monitoring.

### Conditional Upgrades

Cân nhắc:

- Amazon API Gateway.
- Amazon CloudFront.
- Amazon Cognito.
- Amazon SQS.
- Lambda Worker.
- SQS Dead Letter Queue.
- AWS SAM, CDK hoặc Terraform.

Chỉ triển khai nếu có nhu cầu kỹ thuật rõ ràng.

Nếu sử dụng SQS, cần xử lý retry, idempotency, duplicate messages, processing status và DLQ.

Không sử dụng Lambda background tasks phụ thuộc vào việc invocation tiếp tục chạy sau khi response đã kết thúc.

### Future AWS Services

- Amazon Bedrock.
- Amazon SageMaker.
- Amazon OpenSearch Service.
- AWS Step Functions nâng cao.
- Amazon ECS/EKS.
- Multi-region architecture.

Không triển khai thêm dịch vụ chỉ để tăng độ phức tạp của sơ đồ.

Không tự ý tạo tài nguyên tính phí hoặc thay đổi infrastructure đang hoạt động.

Ước tính chi phí, kiểm tra Free Tier hoặc credits thực tế và xin xác nhận trước khi triển khai.

## 12. Security & Privacy

Áp dụng các yêu cầu tối thiểu:

- Authentication.
- Backend Authorization.
- Role-based Access Control.
- Resource Ownership Validation.
- Private S3 Buckets.
- File Type Validation.
- File Size Limits.
- Secure Configuration.
- Least Privilege IAM.
- Secure Credential Management.
- Appropriate CORS.
- Error Handling.
- Protection of Candidate Personal Data.

Không đưa credentials, AWS access keys, tokens hoặc CV thật chứa thông tin cá nhân lên GitHub.

Không ghi toàn bộ nội dung CV vào application logs.

Không cung cấp thông tin hồ sơ ứng viên cho recruiter không được cấp quyền.

Kiểm tra các lỗi IDOR và Broken Object Level Authorization.

## 13. Git Repository Reorganization

Git repository hiện tại mới được tạo vào khoảng ngày 28–29/11/2026. Ngày chính xác cần xác minh từ metadata thực tế nếu cần sử dụng trong báo cáo.

Không giả định Git history phản ánh toàn bộ quá trình học tập trước đó.

Rà soát:

- Repository name.
- Description.
- Remote URL.
- README.
- Branches.
- Tags.
- Project structure.
- .gitignore.
- Environment examples.
- Deployment configurations.
- Duplicate modules.
- Unused dependencies.
- Outdated documentation.
- Temporary files.

Đề xuất tổ chức phiên bản:

- Basic: bản backup bất biến hoặc tag tương ứng.
- Intermediate: phiên bản chính thức đang phát triển.
- Master: specification và future roadmap.

Không bắt buộc tạo nhiều branch nếu không cần thiết.

Không chỉnh sửa lịch sử Git để tạo bằng chứng phát triển giả.

Không backdate commits.

Không giả mạo commit timestamps.

Không viết lại lịch sử repository để tạo cảm giác đồ án đã được phát triển trong 12 tuần.

Nếu backup tồn tại trước thời điểm tạo Git repository, có thể import backup và ghi chú rõ nguồn gốc, thời điểm import và thời điểm tạo bản backup nếu có bằng chứng xác minh.

Cập nhật các GitHub links, deployment URLs, README, CI/CD và documentation theo hệ thống thực tế.

Chỉ thay đổi remote URL, push, rename repository hoặc tạo release sau khi có xác nhận.

## 14. Worklog / Workblog — Evidence Strategy

### Bối cảnh

Tôi cần xây dựng Worklog/Workblog trong 12 tuần.

Tuy nhiên, Git repository của đồ án mới được tạo gần đây nên không thể sử dụng Git commits làm bằng chứng duy nhất cho toàn bộ 12 tuần.

Workblog cần phản ánh cả quá trình:

- Học tập AWS.
- Nghiên cứu tài liệu.
- Làm việc và thực hành tại nhà.
- Nghiên cứu kiến trúc hệ thống.
- Giải quyết vấn đề kỹ thuật.
- Phát triển đồ án.
- Nâng cấp infrastructure.
- Testing.
- Deployment.
- Documentation.

JD Match CV đóng vai trò Capstone Project để tổng hợp và áp dụng kiến thức đã học.

Không giả định đồ án được phát triển liên tục từ tuần đầu tiên.

### Evidence Inventory

Kiểm tra các nguồn bằng chứng có sẵn và được cấp quyền truy cập:

- Git commits.
- Local source code.
- Backup files.
- File metadata.
- Existing screenshots.
- Personal notes.
- ChatGPT conversations.
- Research notes.
- Browser history do tôi cung cấp.
- AWS Console.
- AWS CloudTrail records còn lưu giữ.
- AWS Skill Builder.
- Workshop results.
- API testing.
- Database testing.
- Architecture diagrams.
- Deployment records.

Không truy cập những nguồn dữ liệu cá nhân ngoài phạm vi được cấp quyền.

Không giả định file creation time hoặc modification time đủ để chứng minh toàn bộ nội dung công việc đã thực hiện.

### Evidence Classification

Phân loại:

VERIFIED:

Có bằng chứng trực tiếp và đủ căn cứ xác minh.

RECONSTRUCTED:

Tổng hợp lại từ các tài liệu hoặc bằng chứng còn lưu giữ.

SELF-REPORTED:

Hoạt động thực tế do tôi xác nhận nhưng không còn đầy đủ bằng chứng độc lập.

PLANNED:

Hoạt động dự kiến thực hiện.

NOT VERIFIED:

Chưa đủ thông tin xác minh.

Một hoạt động có thể được đưa vào workblog dưới dạng self-reported nếu quy định của đơn vị đánh giá cho phép, nhưng không được mô tả là đã được xác minh độc lập.

### Evidence Index

Tạo bảng quản lý bằng chứng:

- Evidence ID.
- Activity.
- Activity Date nếu xác định được.
- Evidence Collection Date.
- Source.
- Related Week.
- Related AWS Service.
- Related Project Module.
- Verification Status.
- File Path hoặc URL.
- Notes.

Phân biệt thời điểm thực hiện công việc với thời điểm thu thập lại bằng chứng.

Screenshot được tạo hiện tại chỉ chứng minh trạng thái hiện tại, không tự động chứng minh trạng thái của hệ thống trong quá khứ.

## 15. Workblog 12-week Content Strategy

Phân chia nội dung thành ba nhóm:

- AWS Learning & Technical Research.
- Hands-on Practice at Home.
- Capstone Project Development.

Không bắt buộc mỗi tuần phải có Git commit.

Không bắt buộc mỗi tuần phải triển khai một AWS service.

Không cần gán một tuần phát triển đồ án vào khoảng thời gian trước khi đồ án thực sự bắt đầu.

### Proposed Weekly Topics

Week 1 — Cloud Computing & AWS Fundamentals

- Cloud Computing Concepts.
- AWS Global Infrastructure.
- Shared Responsibility Model.
- AWS service categories.
- Research and learning notes.

Week 2 — AWS IAM & Cloud Security

- IAM Users.
- IAM Roles.
- IAM Policies.
- Least Privilege.
- Authentication and Authorization.
- Security Fundamentals.

Week 3 — Networking & Application Architecture

- VPC Fundamentals.
- Public and Private Resources.
- DNS.
- HTTP/HTTPS.
- Client–Server Architecture.
- REST API Concepts.

Week 4 — AWS Compute & Serverless

- EC2 overview.
- AWS Lambda.
- Serverless Architecture.
- Lambda Function URL.
- API Gateway Concepts.
- Compute comparison.

Week 5 — AWS Storage & Database

- Amazon S3.
- Object Storage.
- Relational and NoSQL Database.
- DynamoDB.
- MongoDB comparison.
- Data persistence.

Week 6 — Monitoring, Reliability & Cost

- Amazon CloudWatch.
- AWS CloudTrail.
- AWS Budgets.
- Error handling.
- AWS Well-Architected Framework.
- Reliability and Cost Optimization.

Week 7 — Recruitment System Research

- Recruitment problem analysis.
- CV–JD Matching concepts.
- Reference repository analysis.
- Functional requirements.
- Candidate and Recruiter workflows.

Week 8 — System Design & Document Processing

- Basic and Intermediate Architecture.
- Data modeling.
- Document extraction.
- PDF and DOCX processing.
- Rule-based information extraction.
- API design.

Week 9 — Matching Algorithm Research

- Keyword Matching.
- Rule-based Matching.
- Skill normalization.
- Weighted Scoring.
- Explainable Matching.
- Limitations and Future NLP Development.

Week 10 — Capstone Development & AWS Integration

- Source code development.
- Database integration.
- AWS Lambda.
- Amazon S3.
- Frontend and backend integration.
- Git repository initialization or development, according to actual dates.

Week 11 — System Reconciliation, Testing & Security

- Codebase synchronization.
- Business logic validation.
- Authentication.
- Authorization.
- Integration testing.
- AWS infrastructure review.
- Debugging.

Week 12 — Final Evaluation & Documentation

- System demonstration.
- Matching test cases.
- Deployment verification.
- Basic vs Intermediate comparison.
- Git cleanup.
- Documentation.
- Master Architecture.
- Future Development.

Đây chỉ là một khung chủ đề đề xuất, không phải nhật ký công việc đã hoàn thành.

Phải điều chỉnh lại thứ tự, ngày tháng và nội dung từng tuần dựa trên thời gian thực tế của kỳ thực tập, những hoạt động tôi xác nhận và bằng chứng còn lưu giữ.

Nếu kỳ thực tập đã kết thúc, không được mô tả hoạt động thực hiện sau kỳ thực tập như thể đã diễn ra trong kỳ thực tập. Có thể ghi nhận chúng dưới dạng bổ sung, tổng kết hoặc phát triển tiếp theo.

Nếu một tuần thiếu bằng chứng:

- Kiểm tra các tài liệu còn lưu.
- Liệt kê thông tin cần tôi xác nhận.
- Ghi nhận những hoạt động thực sự đã thực hiện.
- Tổng hợp lại kiến thức đã học nếu có căn cứ.
- Ghi rõ hạn chế về bằng chứng.

Không bịa hoạt động, workshop, kết quả thực hành hoặc ngày làm việc.

Không tự tạo 12 tuần lịch sử Git giả.

## 16. AWS Learning Resources

Ưu tiên tài liệu chính thức:

https://docs.aws.amazon.com/

https://workshops.aws/

https://skillbuilder.aws/

https://aws.amazon.com/architecture/

https://aws.amazon.com/architecture/well-architected/

Đối với mỗi chủ đề:

- Xác định tài liệu phù hợp.
- Ghi nhận URL cụ thể.
- Tóm tắt kiến thức.
- Giải thích cách kiến thức có thể áp dụng vào JD Match CV.
- Phân biệt đã đọc, đã thực hành và dự kiến nghiên cứu.

Ví dụ:

IAM:

- Hiểu quyền truy cập tài nguyên AWS.
- Áp dụng vào Lambda execution role.
- Giới hạn quyền truy cập S3.

S3:

- Hiểu object storage.
- Áp dụng lưu CV/JD.
- Thiết kế private bucket và quyền truy cập có kiểm soát.

DynamoDB:

- Hiểu partition key, sort key và access patterns.
- Đánh giá khả năng lưu dữ liệu tuyển dụng.
- Chỉ tuyên bố đã tích hợp nếu thực tế sử dụng.

SQS:

- Hiểu message queue và asynchronous processing.
- Nghiên cứu áp dụng cho CV parsing.
- Nếu chưa triển khai, ghi nhận là nghiên cứu hoặc Future Development.

Không tự động đánh dấu tài liệu đã học chỉ vì tài liệu có liên quan đến đồ án.

## 17. Documentation Structure

Tạo hoặc cập nhật bộ tài liệu vừa đủ:

- AGENTS.md
- README.md
- docs/PROJECT_SCOPE.md
- docs/SYSTEM_AUDIT.md
- docs/GAP_ANALYSIS.md
- docs/REQUIREMENTS.md
- docs/ROADMAP.md
- docs/PROGRESS.md
- docs/ARCHITECTURE_BASIC.md
- docs/ARCHITECTURE_INTERMEDIATE.md
- docs/ARCHITECTURE_MASTER.md
- docs/DATA_MODEL.md
- docs/MATCHING_ALGORITHM.md
- docs/AWS_DEPLOYMENT.md
- docs/TESTING_REPORT.md
- docs/FUTURE_DEVELOPMENT.md
- docs/CHANGELOG.md
- docs/adr/
- docs/worklog/
- docs/worklog/EVIDENCE_INDEX.md
- docs/worklog/LEARNING_RESOURCES.md

Tái sử dụng tài liệu hiện tại nếu phù hợp, không tạo nhiều file có nội dung trùng lặp.

Master Architecture và NLP Research phải được lưu dưới dạng tài liệu dự kiến.

README phải phản ánh phiên bản Intermediate thực tế, bao gồm:

- Project Overview.
- Problem Statement.
- Objectives.
- Technology Stack.
- Current Features.
- Architecture Evolution.
- Database Design.
- Rule-based Matching Algorithm.
- AWS Infrastructure.
- Setup Guide.
- Testing Results.
- Known Limitations.
- Future Development.
- References.

Ghi nhận nguồn tham khảo và kiểm tra license trước khi tái sử dụng mã nguồn bên ngoài.

## 18. Implementation Roadmap

Phase 0 — Audit & Recovery

- Kiểm tra Git.
- Bảo toàn backup.
- Rà soát code đang phát triển.
- Xử lý conflicts.
- Đồng bộ frontend và backend.
- Thiết lập baseline.

Phase 1 — Scope & Architecture

- Phân chia Basic, Intermediate và Master.
- Chốt P0/P1/P2.
- Xác định database.
- Rà soát nghiệp vụ.
- Thiết kế Intermediate Architecture.

Phase 2 — Data & Backend Foundation

- Database persistence.
- Data models.
- API contracts.
- Authentication.
- Authorization.
- Business logic.

Phase 3 — Document Processing

- CV upload.
- Secure storage.
- Text extraction.
- Rule-based information extraction.
- Structured data persistence.

Phase 4 — Matching Engine

- Skill normalization.
- Keyword matching.
- Rule-based scoring.
- Matching report.
- Candidate ranking.
- Job recommendation.
- Small-scale functional evaluation.

Không huấn luyện mô hình NLP.

Phase 5 — Recruitment Workflow

- Candidate.
- Recruiter.
- Admin.
- Job management.
- Application management.
- Business edge cases.
- Frontend integration.

Phase 6 — AWS Infrastructure Upgrade

- Database integration.
- Lambda.
- S3.
- IAM.
- CloudWatch.
- SQS nếu phù hợp.
- Security.
- Cost review.

Phase 7 — Finalization

- Integration testing.
- End-to-end testing.
- Regression testing.
- Deployment verification.
- Git cleanup.
- README.
- Workblog evidence inventory.
- Future Development.

Điều chỉnh thứ tự theo dependency thực tế.

## 19. Definition of Done

Intermediate System được xem là hoàn thành khi:

- Frontend và backend đồng bộ.
- Database persistence được xác minh.
- Authentication và authorization hoạt động.
- Candidate có thể quản lý và tải CV.
- CV được trích xuất dữ liệu thực tế.
- Recruiter có thể tạo và quản lý JD.
- Matching Engine tính điểm bằng thuật toán có thể giải thích.
- Có matched skills và missing skills.
- Có candidate ranking và job recommendation cơ bản.
- Candidate có thể ứng tuyển.
- Recruiter có thể cập nhật trạng thái ứng tuyển.
- Các business edge cases quan trọng được xử lý.
- File CV được lưu trữ an toàn.
- AWS infrastructure được xác minh.
- Có kết quả test thực tế.
- Có sơ đồ Basic, Intermediate và Master.
- Git repository phản ánh đúng trạng thái đồ án.
- Các giới hạn thuật toán được ghi nhận.
- Model NLP Training và Semantic Matching nằm trong Future Development.
- Có khung Workblog 12 tuần và danh mục bằng chứng trung thực.

Không bắt buộc hoàn thành mọi P1 hoặc P2 để nghiệm thu.

## 20. Execution Rules

Không:

- Viết lại toàn bộ dự án.
- Rollback tùy tiện về backup.
- Sao chép nguyên repository tham chiếu.
- Huấn luyện mô hình AI hoặc NLP.
- Tạo training pipeline không cần thiết.
- Thay đổi stack không có lý do.
- Thay đổi database chỉ để tăng độ phức tạp.
- Triển khai thêm AWS services chỉ để làm đẹp kiến trúc.
- Redesign toàn bộ frontend.
- Làm mất dữ liệu.
- Hardcode dữ liệu nghiệp vụ.
- Tạo mock data để che giấu chức năng chưa hoàn thiện.
- Tạo kết quả kiểm thử giả.
- Tạo số liệu AI Accuracy giả.
- Tạo worklog hoặc bằng chứng giả.
- Backdate Git commits.
- Tự ý deploy hoặc phát sinh chi phí.
- Tự ý thay đổi remote repository.
- Xóa module chưa xác minh.

Ưu tiên:

Correctness → Consistency → Stability → Security → Business Features → AWS Integration → Documentation.

Duy trì Single Source of Truth cho project scope, architecture, API contracts và development progress.

Sau mỗi phase, cập nhật các file đã chỉnh sửa, test đã chạy, kết quả thực tế, blocker và công việc tiếp theo.

## 21. Start Execution

Bây giờ hãy bắt đầu bằng System Audit & Reconciliation.

Thực hiện:

1. Kiểm tra toàn bộ Git status và backup.
2. Bảo toàn code đang chỉnh sửa.
3. Xác định những thay đổi Master chưa hoàn thành.
4. Rà soát frontend, backend, database và AWS.
5. Xác định các điểm không đồng bộ.
6. Đối chiếu Basic, Current, Intermediate và Master.
7. Chốt P0, P1 và P2.
8. Kiểm tra database thực tế.
9. Đề xuất database phù hợp.
10. Rà soát nghiệp vụ frontend và backend.
11. Đánh giá matching engine hiện tại.
12. Đề xuất Rule-based Matching Engine không cần training.
13. Thiết kế Intermediate AWS Architecture.
14. Lập kế hoạch Git cleanup.
15. Tạo Workblog Evidence Inventory.
16. Xác định những thông tin lịch sử cần tôi cung cấp hoặc xác nhận.
17. Xây dựng roadmap triển khai.
18. Tiến hành sửa lỗi an toàn sau khi thiết lập checkpoint.

Kết quả đầu tiên phải bao gồm:

- Current System Audit.
- Git Status Report.
- Database Verification.
- AWS Infrastructure Report.
- Frontend Business Audit.
- Basic vs Intermediate vs Master Matrix.
- P0/P1/P2 Requirements.
- Matching Engine Proposal.
- No-training Algorithm Design.
- Conflict Resolution Plan.
- Intermediate Architecture.
- Git Cleanup Plan.
- Workblog Evidence Strategy.
- 12-week Content Roadmap.
- Risks and Blockers.

Không chỉ lập kế hoạch rồi dừng lại. Hãy trực tiếp thực hiện những thay đổi an toàn và có thể kiểm thử.

Các thay đổi kiến trúc lớn, migration database, thao tác Git từ xa, xóa dữ liệu hoặc thay đổi AWS infrastructure phải được xác nhận trước khi thực hiện.

Mục tiêu cuối cùng là xây dựng JD Match CV thành một hệ thống tuyển dụng cấp độ Intermediate, có kiến trúc phần mềm và AWS rõ ràng, sử dụng thuật toán matching không cần huấn luyện, đủ nghiệp vụ thực tế, có khả năng demo end-to-end và có tài liệu phục vụ Workblog 12 tuần.

NLP Model Training, Semantic Matching và các công nghệ AI nâng cao được giữ lại trong Master System dưới dạng Future Development.

## 22. Frontend Engineering, Skills Application & Design System

### 22.1. Review Existing Frontend Skills

Trước khi tiếp tục thiết kế hoặc xây dựng frontend, hãy rà soát toàn bộ các Frontend Skills, Design Skills, tài liệu hướng dẫn và design references mà tôi đã cung cấp hoặc cài đặt trong môi trường phát triển trước đó.

Kiểm tra các thư mục, tài liệu và cấu hình liên quan nếu tồn tại:

- `SKILL.md`
- `AGENTS.md`
- `.agents/skills/`
- `.codex/skills/`
- Frontend Guidelines.
- UI/UX Guidelines.
- Design System Documentation.
- Component Guidelines.
- Các tài liệu và hình ảnh tham chiếu đã được cung cấp.
- File `style.css` mà tôi đã yêu cầu nghiên cứu trước đó.

Không chỉ đọc tên của các skills. Phải đọc nội dung, hiểu mục đích, nguyên tắc thiết kế và áp dụng những hướng dẫn phù hợp vào quá trình triển khai frontend.

Nếu các skills hoặc tài liệu không còn trong context hiện tại, hãy tìm lại trong workspace và các nguồn được cấp quyền truy cập.

Không tự giả định nội dung của những skills chưa đọc được.

Tạo bảng tổng hợp:

- Skill name.
- Skill purpose.
- Applicable principles.
- Related frontend components.
- Implementation status.
- Verification results.

### 22.2. Style.css — Visual Source of Truth

Sử dụng file `style.css` mà tôi đã cung cấp trước đó làm nguồn tham chiếu chính về phong cách thiết kế giao diện.

Phân tích kỹ:

- Color palette.
- CSS variables.
- Design tokens.
- Typography.
- Font sizes.
- Font weights.
- Line heights.
- Spacing system.
- Padding and margins.
- Border radius.
- Borders.
- Shadows.
- Background colors.
- Component states.
- Button styles.
- Input styles.
- Card styles.
- Navigation styles.
- Layout principles.
- Responsive breakpoints.
- Hover effects.
- Focus states.
- Animations and transitions nếu có.

Phải xác định đâu là những đặc điểm tạo nên visual identity của giao diện tham chiếu.

Không chỉ sao chép một vài mã màu từ style.css rồi tự thiết kế phần còn lại theo phong cách mặc định của AI.

Không ghi đè style.css hoặc thay đổi design tokens tùy tiện.

Nếu cần chuyển đổi các giá trị trong style.css sang Tailwind CSS, CSS Modules, SCSS hoặc hệ thống styling hiện tại, phải bảo toàn ý nghĩa thiết kế và tránh tạo nhiều nguồn định nghĩa style khác nhau.

### 22.3. Design Priority

Áp dụng thứ tự ưu tiên sau:

1. Yêu cầu nghiệp vụ và phạm vi Intermediate System.
2. Design requirements do tôi cung cấp.
3. Visual identity từ style.css.
4. Các Frontend Skills và UI/UX Skills đã học hoặc được cài đặt.
5. Các reusable components đang hoạt động tốt.
6. Các đề xuất cải tiến UI/UX phù hợp.

Repository cv_jd_mapping chỉ được sử dụng làm tài liệu tham chiếu về nghiệp vụ, kiến trúc và system workflow.

Không sao chép giao diện của repository đó nếu không phù hợp với phong cách thiết kế mà tôi đã lựa chọn.

Nếu có sự xung đột giữa Frontend Skills và style.css, ưu tiên bảo toàn visual identity từ style.css, đồng thời áp dụng các nguyên tắc về accessibility, usability và maintainability từ skills.

### 22.4. Frontend Architecture

Rà soát và tái cấu trúc frontend theo hướng modular, reusable và maintainable.

Tổ chức các thành phần phù hợp với technology stack hiện tại:

- Layouts.
- Pages.
- Feature modules.
- Shared components.
- UI components.
- Forms.
- API services.
- Hooks hoặc composables nếu phù hợp.
- State management.
- Authentication.
- Route guards.
- Utilities.
- Types.
- Constants.
- Validation schemas.
- Design tokens.
- Styles.

Không bắt buộc thay đổi frontend framework.

Không cài thêm UI framework hoặc component library nếu hệ thống hiện tại đã đáp ứng yêu cầu.

Không xây dựng lại toàn bộ frontend từ đầu nếu các component hiện tại vẫn có thể tái sử dụng.

Tránh:

- Duplicate components.
- Duplicate CSS.
- Inline styles không cần thiết.
- Hardcoded colors.
- Hardcoded spacing.
- Business logic nằm trực tiếp trong UI components.
- Components quá lớn.
- Các trang có phong cách thiết kế không đồng nhất.

### 22.5. Unified Design System

Xây dựng hoặc chuẩn hóa Design System dựa trên style.css.

Các thành phần cần đồng nhất:

- Primary Button.
- Secondary Button.
- Icon Button.
- Input.
- Select.
- Textarea.
- Checkbox.
- Radio Button.
- Search Bar.
- Filter.
- Badge.
- Card.
- Job Card.
- Candidate Card.
- CV Card.
- Modal.
- Dropdown.
- Table.
- Pagination.
- Tabs.
- Sidebar.
- Header.
- Breadcrumb.
- Toast.
- Tooltip.
- Loading Skeleton.
- Empty State.
- Error State.
- Confirmation Dialog.
- Status Indicator.
- Matching Score Indicator.

Mỗi component phải có style, spacing, typography và behavior nhất quán.

Không tạo một component mới cho mỗi trang nếu có thể tái sử dụng component đã tồn tại.

### 22.6. Visual Identity & UI Quality

Giao diện phải mang phong cách chuyên nghiệp của một nền tảng tuyển dụng hiện đại.

Ưu tiên:

- Clean.
- Minimal.
- Professional.
- Consistent.
- Accessible.
- Responsive.
- Information-oriented.
- Human-centered Design.

Áp dụng màu sắc, typography, spacing, border radius và các đặc điểm trực quan từ style.css đã được cung cấp.

Không tự ý sử dụng:

- Gradient không phù hợp.
- Glassmorphism.
- Neon colors.
- Excessive shadows.
- Excessive animations.
- Decorative elements không phục vụ nghiệp vụ.
- Emoji thay thế icon chuyên nghiệp.
- Quá nhiều badge.
- Quá nhiều card lồng nhau.
- Các layout mang phong cách AI-generated chung chung.

Chỉ sử dụng những hiệu ứng hoặc yếu tố trên khi phù hợp với style.css và design references thực tế.

Ưu tiên chất lượng bố cục, hierarchy, whitespace và khả năng đọc hơn các hiệu ứng trang trí.

### 22.7. Business-oriented Frontend

Frontend phải được xây dựng dựa trên luồng nghiệp vụ thực tế, không chỉ tạo ra các màn hình đẹp.

Rà soát đầy đủ các nhóm giao diện thuộc phạm vi Intermediate.

**Public Pages:**

- Landing Page.
- Job Listing.
- Job Detail.
- Company Detail nếu phù hợp.
- Login.
- Register.

**Candidate Pages:**

- Candidate Dashboard.
- Candidate Profile.
- CV Management.
- CV Upload.
- CV Detail.
- CV Analysis Result.
- CV–JD Matching Report.
- Recommended Jobs.
- Application History.
- Application Detail.

**Recruiter Pages:**

- Recruiter Dashboard.
- Company Profile.
- Job Management.
- Create Job.
- Edit Job.
- Job Detail Management.
- Applicant List.
- Candidate Detail.
- Candidate Ranking.
- Matching Report.
- Application Status Management.

**Admin Pages:**

- Admin Dashboard.
- User Management.
- Job Management.
- Account Status Management.
- Basic System Monitoring nếu phù hợp.

Danh sách trên là phạm vi để rà soát, không phải yêu cầu bắt buộc tạo toàn bộ màn hình mới.

Ưu tiên tái sử dụng các trang hiện có, gộp những chức năng có liên quan và chỉ bổ sung màn hình khi nghiệp vụ thực sự yêu cầu.

Các màn hình thuộc Master System chưa được triển khai phải đưa vào Future Development.

Không tạo UI giả cho các chức năng chưa có backend.

### 22.8. Matching Result UI

Thiết kế giao diện kết quả CV–JD Matching phù hợp với Rule-based Matching Engine của Intermediate System.

Hiển thị dữ liệu thực tế từ backend:

- Overall Matching Score.
- Required Skills Score.
- Experience Score.
- Preferred Skills Score.
- Location & Work Mode Score.
- Matched Skills.
- Missing Skills.
- Experience Comparison.
- Data Completeness.
- Matching Warnings.
- Improvement Suggestions nếu có.
- Matching Timestamp.

Nếu thuật toán scoring thực tế sử dụng các tiêu chí khác, giao diện phải phản ánh đúng API contract và configuration hiện tại.

Không hardcode các điểm thành phần.

Không sử dụng thuật ngữ AI Accuracy để mô tả Matching Score.

Không hiển thị rằng hệ thống đang sử dụng hoặc đã huấn luyện mô hình NLP khi thực tế chỉ sử dụng Rule-based Matching.

Thiết kế giao diện giúp ứng viên và nhà tuyển dụng hiểu được vì sao hệ thống đưa ra kết quả, thay vì chỉ hiển thị một con số phần trăm.

### 22.9. UX States & Real-world Scenarios

Mỗi màn hình phải xử lý các trạng thái phù hợp:

- Default.
- Loading.
- Empty.
- Success.
- Error.
- Disabled.
- Unauthorized.
- Processing.
- Retry.
- Validation error.

Đặc biệt kiểm tra:

- Chưa đăng nhập.
- Chưa có CV.
- CV đang xử lý.
- CV xử lý thất bại.
- CV không có đủ thông tin.
- Không tìm thấy việc làm.
- Không có ứng viên.
- Tin tuyển dụng hết hạn.
- Tin tuyển dụng đã đóng.
- Ứng tuyển trùng.
- Matching result chưa tồn tại.
- Matching result đã cũ.
- API mất kết nối.
- Database xảy ra lỗi.
- Người dùng không có quyền truy cập.

Không để màn hình trắng hoặc loading vô hạn.

Không hiển thị dữ liệu mock thay thế dữ liệu thật khi API xảy ra lỗi.

Các thông báo cần rõ ràng, sử dụng tiếng Việt tự nhiên và hướng dẫn người dùng thực hiện bước tiếp theo.

### 22.10. Preserve Existing UI Requirements

Giữ nguyên toàn bộ các yêu cầu giao diện đã thống nhất trước đó.

Job Detail Page:

- Hạn nộp hồ sơ cùng hàng với tên công ty.
- Căn phải, phía trên thẻ Kinh nghiệm.
- Hiển thị Ngày đăng tin theo định dạng DD/MM/YYYY.
- Giữ bố cục hiện tại nếu vẫn đáp ứng nghiệp vụ.

Job Listing Page:

- Hiển thị chính xác "Kinh nghiệm: Không yêu cầu".
- Không hiển thị "Kinh nghiệm: Không yêu cầu kinh nghiệm".
- Không bỏ tiền tố "Kinh nghiệm:".
- Hiển thị "Đăng hôm nay", "Đăng 1 ngày trước" hoặc "Đăng N ngày trước".
- Sử dụng ngày đăng thực tế từ database.
- Đặt thời gian đăng cùng hàng với mức lương, căn phải.
- Giữ bố cục hai cột trên desktop nếu phù hợp với kích thước màn hình.

Không để quá trình refactoring làm mất các cải tiến UI đã hoàn thành.

### 22.11. Responsive Design & Accessibility

Kiểm tra giao diện trên:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Đảm bảo:

- Không overflow theo chiều ngang.
- Không chồng chéo nội dung.
- Không vỡ layout khi dữ liệu dài.
- Navigation phù hợp với kích thước màn hình.
- Form dễ sử dụng.
- Button có trạng thái tương tác rõ ràng.
- Keyboard navigation.
- Accessible labels.
- Focus states.
- Color contrast phù hợp.
- Semantic HTML.

Không chỉ thu nhỏ giao diện desktop để tạo giao diện mobile.

### 22.12. Frontend Performance

Ưu tiên:

- Reusable components.
- Efficient rendering.
- Lazy loading khi phù hợp.
- Asset optimization.
- Image optimization.
- API request optimization.
- Pagination.
- Search debounce nếu cần.
- Consistent loading states.

Không thêm các thư viện animation, chart hoặc UI có kích thước lớn nếu không cần thiết.

Chỉ tối ưu những vấn đề có thể xác định được từ hệ thống thực tế.

### 22.13. Frontend & Backend Synchronization

Frontend phải được xây dựng đồng bộ với:

- API contracts.
- Database schemas.
- Authentication.
- Authorization.
- Matching Engine.
- Application Workflow.
- Job Lifecycle.
- AWS infrastructure.

Không duy trì data models khác nhau giữa frontend và backend cho cùng một nghiệp vụ.

Không xây dựng chức năng frontend dựa trên những API chưa tồn tại mà không ghi nhận rõ trạng thái.

Không hardcode:

- Job counts.
- Candidate counts.
- Matching scores.
- Application statuses.
- Salary information.
- Dates.
- Dashboard statistics.

Mọi dữ liệu nghiệp vụ phải được lấy từ nguồn dữ liệu chính thức của hệ thống.

### 22.14. Frontend Audit Before Implementation

Trước khi chỉnh sửa giao diện, hãy cung cấp Frontend Audit Report.

Đánh giá từng trang theo các tiêu chí:

- Current implementation.
- Business completeness.
- Visual consistency.
- Design system compliance.
- Skill compliance.
- API integration.
- Responsive quality.
- Accessibility.
- Existing issues.
- Required improvements.
- Implementation priority.

Phân loại:

- KEEP: Giữ nguyên.
- FIX: Sửa lỗi.
- REFACTOR: Tái cấu trúc code.
- RESTYLE: Điều chỉnh phong cách.
- COMPLETE: Hoàn thiện nghiệp vụ.
- ADD: Bổ sung chức năng cần thiết.
- DEFER: Đưa vào Future Development.

Không tự động redesign tất cả các trang.

Ưu tiên xử lý những thành phần ảnh hưởng trực tiếp đến luồng nghiệp vụ chính.

### 22.15. Frontend Skills & Workblog Integration

Quá trình phát triển frontend cũng là một phần của nội dung Workblog 12 tuần.

Ghi nhận những nội dung thực tế:

- Frontend Skills đã nghiên cứu.
- UI/UX principles đã áp dụng.
- Phân tích style.css.
- Design System development.
- Component architecture.
- Responsive Design.
- API integration.
- State management.
- Form validation.
- Accessibility.
- Frontend performance.
- Business logic integration.
- Debugging.
- Testing.
- Frontend deployment trên AWS.

Mỗi nội dung cần giải thích:

1. Kiến thức hoặc kỹ năng đã nghiên cứu.
2. Vấn đề tồn tại trong hệ thống.
3. Phương pháp áp dụng.
4. Thành phần được cải tiến.
5. Kết quả thực tế.
6. Hạn chế còn tồn tại.
7. Bằng chứng nếu có.

Lưu các screenshots Before/After tại thời điểm thực hiện thay đổi.

Ghi nhận các Git commits thực tế từ thời điểm hiện tại.

Không tạo bằng chứng hoặc lịch sử phát triển giả cho các tuần trước đó.

### 22.16. Frontend Documentation

Tạo hoặc cập nhật các tài liệu phù hợp:

- `docs/FRONTEND_ARCHITECTURE.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/FRONTEND_AUDIT.md`
- `docs/FRONTEND_SKILLS_APPLICATION.md`
- `docs/UI_UX_GUIDELINES.md`

Có thể gộp các tài liệu nếu nội dung trùng lặp.

Ghi nhận:

- Design references.
- Style.css analysis.
- Design tokens.
- Component inventory.
- Frontend architecture.
- Skills applied.
- Business workflows.
- UI states.
- Responsive strategy.
- Accessibility requirements.
- Implemented features.
- Known limitations.
- Future improvements.

### 22.17. Frontend Definition of Done

Frontend được xem là hoàn thành khi:

- Tuân thủ phong cách thiết kế từ style.css đã cung cấp.
- Áp dụng được các Frontend Skills phù hợp.
- Có Design System nhất quán.
- Các components có khả năng tái sử dụng.
- Không tồn tại nhiều phong cách thiết kế mâu thuẫn.
- Các luồng nghiệp vụ chính hoạt động end-to-end.
- Đồng bộ hoàn toàn với backend và database.
- Matching Report sử dụng kết quả thực tế.
- Xử lý đầy đủ loading, empty và error states cần thiết.
- Responsive trên desktop và mobile.
- Không có lỗi nghiêm trọng trong các luồng nghiệp vụ chính.
- Build, lint, type check và các test hiện có được thực hiện.
- Có tài liệu và bằng chứng về quá trình cải tiến.

### 22.18. Execution Requirements

Hãy tích hợp phần Frontend Engineering này vào Intermediate System Roadmap hiện tại.

Thực hiện theo thứ tự:

1. Đọc lại các Frontend Skills.
2. Tìm và phân tích style.css đã được cung cấp.
3. Rà soát frontend hiện tại.
4. Xác định sự khác biệt giữa giao diện hiện tại và phong cách tham chiếu.
5. Kiểm tra mức độ hoàn thiện nghiệp vụ.
6. Kiểm tra frontend–backend synchronization.
7. Chuẩn hóa Design System.
8. Refactor shared components.
9. Hoàn thiện các luồng nghiệp vụ thuộc P0.
10. Điều chỉnh giao diện và responsive.
11. Kiểm thử toàn bộ frontend.
12. Cập nhật documentation.
13. Thu thập bằng chứng phục vụ Workblog.
14. Đồng bộ Git repository theo trạng thái thực tế.

Không bỏ qua giai đoạn System Audit & Reconciliation để tập trung ngay vào thiết kế giao diện.

Không mở rộng phạm vi trở lại Master System.

Mục tiêu cuối cùng là xây dựng một frontend có chất lượng thiết kế chuyên nghiệp, mang phong cách từ style.css tôi đã cung cấp, thể hiện được các kỹ năng frontend đã nghiên cứu, có nghiệp vụ thực tế và đồng bộ với kiến trúc Intermediate của toàn bộ đồ án.