# MASTER PROMPT — JD MATCH CV SYSTEM REFACTORING & DEVELOPMENT

Phạm vi bàn giao hiện tại theo [INTERMEDIATE_SPEC_V2](INTERMEDIATE_SPEC_V2.md) và [PROJECT_SCOPE](PROJECT_SCOPE.md), ADR0019. Tài liệu Master này giữ nguyên vai trò định hướng dài hạn; phần NLP/semantic/model training không bắt buộc V2. Roadmap V2 hiện hành tại ROADMAP, nội dung gốc dưới đây giữ để truy vết.

## 1. Role & Context

Hãy đóng vai trò đồng thời là:

- Senior Software Architect.
- Senior Full-stack Engineer.
- AWS Cloud Solutions Architect.
- AI/ML Engineer chuyên về NLP và Information Retrieval.
- DevSecOps Engineer.
- Technical Lead chịu trách nhiệm phát triển và tái cấu trúc hệ thống.

Bạn đang tiếp tục phát triển đồ án JD Match CV hiện tại của tôi. Đây là nền tảng tuyển dụng tích hợp khả năng phân tích CV, đối chiếu CV với JD, đề xuất việc làm và quản lý quy trình ứng tuyển.

Repository tham chiếu:

https://github.com/thaikhang113/cv_jd_mapping

Hãy nghiên cứu trực tiếp repository này để hiểu đầy đủ mục đích, kiến trúc, quy trình xử lý, thuật toán, business logic, data model, API và kết quả đầu ra của hệ thống.

Tôi muốn phát triển và tái cấu trúc đồ án hiện tại theo hướng kế thừa những điểm mạnh của repository tham chiếu, đồng thời cải tiến các hạn chế để xây dựng một hệ thống hoàn chỉnh, có kiến trúc rõ ràng, khả năng mở rộng, bảo mật và triển khai thực tế trên AWS.

Không chỉ phát triển giao diện. Cần tập trung vào toàn bộ vòng đời dữ liệu, nghiệp vụ, thuật toán, backend, frontend, cloud infrastructure và chất lượng phần mềm.

---

## 2. Core Objectives

Nâng cấp JD Match CV thành một Intelligent Recruitment & CV–JD Matching Platform với các mục tiêu:

- Automated CV Parsing.
- Automated JD Parsing.
- Structured Information Extraction.
- CV–JD Matching.
- Explainable Matching Score.
- Candidate Ranking.
- Personalized Job Recommendation.
- CV Improvement Analysis.
- Applicant Tracking System (ATS).
- Recruitment Management.
- Role-based Access Control.
- Cloud-native Architecture.
- System Observability.
- Automated Testing & Deployment.

Hệ thống phải phục vụ ba nhóm người dùng chính:

1. Candidate — Ứng viên.
2. Recruiter — Nhà tuyển dụng.
3. Administrator — Quản trị viên.

Mục tiêu không đơn thuần là xây dựng website đăng tin tuyển dụng mà là xây dựng một hệ thống hỗ trợ ra quyết định trong tuyển dụng dựa trên dữ liệu và khả năng phân tích CV–JD.

---

## 3. Phase 0 — Repository Analysis & System Audit

Trước khi sửa bất kỳ phần nào, hãy phân tích toàn bộ codebase hiện tại và repository tham chiếu.

### 3.1. Phân tích repository tham chiếu

Nghiên cứu:

- README.md.
- DEPLOYMENT.md.
- Backend architecture.
- Frontend architecture.
- REST API endpoints.
- Database schemas.
- Authentication and authorization.
- CV parsing pipeline.
- JD parsing pipeline.
- Matching engine.
- Background processing workers.
- Recruitment workflow.
- Candidate ranking.
- Evaluation report.
- Unit tests.
- Docker configuration.
- CI/CD workflows.
- Cloud deployment architecture.

Đặc biệt nghiên cứu các module như:

- `cv_parser.py`
- `jd_parser.py`
- `matching.py`
- `cv_worker.py`
- `cvs.py`
- `jobs.py`
- `matches.py`
- `applications.py`
- `database.py`
- `test_matching.py`

Xác minh tên file, đường dẫn và chức năng dựa trên mã nguồn thực tế.

Không chỉ dựa vào README để kết luận về khả năng của hệ thống.

Nếu repository không thể truy cập đầy đủ, hãy ghi rõ những phần chưa xác minh thay vì tự suy diễn.

### 3.2. Phân tích đồ án hiện tại

Xác định chính xác:

- Technology stack hiện tại.
- Kiến trúc frontend và backend.
- Cấu trúc thư mục.
- Database và data models.
- Authentication mechanism.
- API contracts.
- AWS services đang sử dụng.
- Infrastructure configuration.
- Deployment workflow.
- Các chức năng đã hoàn thành.
- Các chức năng còn thiếu.
- Technical debt.
- Security vulnerabilities.
- Performance bottlenecks.
- Code duplication.
- Hardcoded data.
- Mock data chưa kết nối backend.
- Các chức năng chỉ tồn tại ở UI nhưng chưa có business logic thực tế.

Không giả định đồ án hiện tại đang sử dụng cùng technology stack với repository tham chiếu.

### 3.3. Gap Analysis

Tạo bảng so sánh giữa hệ thống hiện tại và repository tham chiếu với các cột:

- Module / Feature.
- Current Implementation.
- Reference Implementation.
- Target Implementation.
- Missing Requirements.
- Priority.
- Technical Risk.
- Acceptance Criteria.

Phân loại trạng thái từng chức năng:

- Implemented.
- Partially Implemented.
- Missing.
- Requires Refactoring.
- Requires Optimization.
- Requires Security Improvement.

Từ kết quả phân tích, xây dựng roadmap và dependency graph trước khi triển khai.

---

## 4. Target System Architecture

Tái cấu trúc hệ thống theo các nguyên tắc:

- Separation of Concerns.
- Single Responsibility Principle.
- High Cohesion.
- Low Coupling.
- Modular Architecture.
- Dependency Inversion khi phù hợp.
- API-first Design.
- Secure by Design.
- Testability.
- Maintainability.
- Scalability.

Tách biệt rõ ràng các lớp:

- Presentation Layer.
- Application Layer.
- Domain Layer.
- Infrastructure Layer.
- Data Access Layer.
- Processing and Intelligence Layer.

Các module nghiệp vụ chính cần được tổ chức độc lập về trách nhiệm:

- Authentication.
- User Management.
- Company Management.
- Candidate Management.
- Recruiter Management.
- CV Management.
- Job Management.
- Document Processing.
- Skill Taxonomy.
- Matching Engine.
- Recommendation Engine.
- Application Management.
- Candidate Ranking.
- Messaging.
- Administration.
- Analytics.
- Background Processing.
- Audit Logging.

Có thể tổ chức backend theo Modular Monolith kết hợp các asynchronous workers nếu phù hợp với quy mô đồ án.

Không bắt buộc sử dụng Microservices hoặc áp dụng Clean Architecture một cách máy móc. Tránh overengineering và không tạo thêm abstraction nếu không mang lại giá trị.

Giữ technology stack hiện tại nếu vẫn đáp ứng được yêu cầu. Chỉ đề xuất thay đổi stack khi có lý do kỹ thuật rõ ràng, đánh giá tác động và phương án migration.

---

## 5. Candidate Module

Hoàn thiện toàn bộ quy trình dành cho ứng viên.

### Candidate Profile

- Quản lý thông tin cá nhân.
- Thông tin liên hệ.
- Kỹ năng chuyên môn.
- Kinh nghiệm làm việc.
- Học vấn.
- Chứng chỉ.
- Dự án cá nhân.
- Ngoại ngữ.
- Định hướng nghề nghiệp.
- Địa điểm và hình thức làm việc mong muốn.

### CV Management

- Upload CV định dạng PDF và DOCX.
- Hỗ trợ PDF scan thông qua OCR.
- Quản lý nhiều CV.
- Xem trước CV.
- Đặt CV mặc định.
- Cập nhật và xóa CV.
- Quản lý phiên bản CV.
- Hiển thị trạng thái xử lý CV.

Các trạng thái xử lý đề xuất:

- Pending.
- Processing.
- Completed.
- Failed.

### Job Discovery

- Tìm kiếm việc làm.
- Lọc theo vị trí tuyển dụng.
- Lọc theo địa điểm.
- Lọc theo kinh nghiệm.
- Lọc theo mức lương.
- Lọc theo hình thức làm việc.
- Lọc theo nhóm ngành.
- Xem chi tiết công ty.
- Xem chi tiết việc làm.
- Đề xuất việc làm dựa trên CV.
- Xem mức độ phù hợp với từng JD.

### Application Management

- Chọn CV khi ứng tuyển.
- Nộp hồ sơ.
- Xem lịch sử ứng tuyển.
- Theo dõi trạng thái.
- Xem thông tin công việc đã ứng tuyển.
- Nhận thông báo khi trạng thái thay đổi.

---

## 6. Recruiter Module

Xây dựng hệ thống dành cho nhà tuyển dụng theo quy trình thực tế.

### Company Management

- Hồ sơ doanh nghiệp.
- Logo và thông tin công ty.
- Lĩnh vực hoạt động.
- Quy mô nhân sự.
- Địa chỉ.
- Website.
- Quản lý danh sách việc làm.
- Quản lý quyền truy cập của recruiter thuộc doanh nghiệp.

### Job Management

- Tạo tin tuyển dụng.
- Upload tài liệu JD.
- Tự động trích xuất thông tin JD.
- Chỉnh sửa bản nháp trước khi đăng.
- Cập nhật và đóng tin tuyển dụng.
- Quản lý ngày đăng.
- Quản lý hạn nộp hồ sơ.
- Quản lý kỹ năng bắt buộc.
- Quản lý kỹ năng ưu tiên.
- Quản lý yêu cầu kinh nghiệm.
- Quản lý salary range.
- Quản lý employment type.
- Quản lý work mode.
- Quản lý địa điểm làm việc.

Các trạng thái tin tuyển dụng:

- Draft.
- Published.
- Closed.
- Expired.
- Archived.

### Candidate Screening

- Xem danh sách ứng viên theo từng JD.
- Tự động phân tích CV khi ứng viên ứng tuyển.
- Xếp hạng ứng viên theo Matching Score.
- Lọc theo mức độ phù hợp.
- Xem chi tiết điểm thành phần.
- Xem kỹ năng phù hợp.
- Xem kỹ năng còn thiếu.
- Xem bằng chứng trích xuất từ CV.
- Chạy lại matching khi dữ liệu thay đổi.
- Quản lý danh sách ứng viên tiềm năng.
- Thêm ghi chú nội bộ.

Recruiter chỉ được truy cập hồ sơ ứng viên trong phạm vi tuyển dụng mà mình được cấp quyền.

### Applicant Tracking System

Xây dựng quy trình quản lý ứng viên theo các trạng thái:

Applied → Shortlisted → Interviewing → Offered → Hired.

Bổ sung các trạng thái ngoại lệ phù hợp như Rejected và Withdrawn.

Mỗi lần thay đổi trạng thái cần lưu:

- Previous status.
- New status.
- Changed by.
- Changed at.
- Note.
- Application ID.

Kiểm soát các transition hợp lệ giữa các trạng thái.

Không sử dụng Matching Score làm căn cứ duy nhất để tự động loại bỏ hoặc tuyển dụng ứng viên. Quyết định cuối cùng thuộc về nhà tuyển dụng.

---

## 7. Administrator Module

Xây dựng hệ thống quản trị với các chức năng:

- Dashboard tổng quan.
- Quản lý người dùng.
- Quản lý phân quyền.
- Quản lý doanh nghiệp.
- Quản lý tin tuyển dụng.
- Quản lý CV trong phạm vi quyền được cấp.
- Giám sát matching results.
- Quản lý đơn ứng tuyển.
- Quản lý danh mục kỹ năng.
- Quản lý ngành nghề.
- Quản lý job categories.
- Giám sát processing jobs.
- Theo dõi lỗi hệ thống.
- Audit logs.
- System statistics.

Áp dụng Principle of Least Privilege, kể cả đối với tài khoản quản trị.

---

## 8. Document Processing Pipeline

Đây là một trong những module cốt lõi của đồ án.

Thiết kế pipeline xử lý tài liệu theo quy trình:

Document Upload → File Validation → Secure Storage → Processing Queue → Text Extraction → Text Cleaning → Information Extraction → Data Normalization → Structured Data Persistence → Matching Trigger.

### 8.1. CV Parsing

Hỗ trợ:

- PDF text extraction.
- DOCX extraction.
- OCR fallback dành cho PDF scan.
- Tiếng Việt và tiếng Anh.
- Unicode normalization.
- Text cleaning.
- Section detection.
- Duplicate removal.
- Skill extraction.
- Experience extraction.
- Education extraction.
- Certification extraction.
- Project extraction.
- Contact information extraction.

Thông tin CV sau khi xử lý cần được lưu dưới dạng structured data.

Bao gồm:

- Personal information.
- Skills.
- Tools and technologies.
- Experience.
- Experience years.
- Education.
- Certifications.
- Projects.
- Languages.
- Location.
- Raw extracted text.
- Parsing metadata.
- Parsing warnings.

Xử lý trường hợp thông tin bị thiếu hoặc không thể xác định.

Không tự suy diễn dữ liệu cá nhân hoặc kinh nghiệm không tồn tại trong CV.

### 8.2. JD Parsing

Cho phép recruiter upload tài liệu JD hoặc nhập nội dung trực tiếp.

Trích xuất:

- Job title.
- Company information.
- Job description.
- Responsibilities.
- Requirements.
- Required skills.
- Nice-to-have skills.
- Required experience.
- Education requirements.
- Salary range.
- Job category.
- Seniority level.
- Employment type.
- Work mode.
- Location.
- Benefits.
- Application deadline.

JD sau khi parsing phải ở trạng thái Draft để recruiter kiểm tra và xác nhận trước khi publish.

### 8.3. Skill Taxonomy

Xây dựng danh mục kỹ năng chuẩn hóa, hỗ trợ:

- Skill aliases.
- Synonyms.
- Abbreviations.
- Technology categories.
- Skill normalization.
- Vietnamese and English variants.

Ví dụ:

- Amazon Web Services → AWS.
- PostgreSQL → PostgreSQL.
- React.js → React.
- Kubernetes → Kubernetes.
- K8s → Kubernetes.
- JS → JavaScript.

Không phụ thuộc hoàn toàn vào việc đối chiếu chuỗi ký tự chính xác.

Danh mục kỹ năng phải có khả năng mở rộng và cập nhật mà không cần chỉnh sửa trực tiếp matching engine.

---

## 9. CV–JD Matching Engine

Nghiên cứu và kế thừa cách tiếp cận Hybrid Matching của repository tham chiếu.

Matching Engine phải là một module độc lập, không đặt toàn bộ thuật toán trực tiếp trong API route hoặc frontend component.

### 9.1. Baseline Matching Model

Triển khai hoặc chuẩn hóa baseline dựa trên bốn tiêu chí:

- Skill Matching: 40%.
- Experience Matching: 20%.
- Text Similarity: 30%.
- Location Matching: 10%.

Overall Matching Score = Skill Score + Experience Score + Similarity Score + Location Score.

Tổng điểm nằm trong khoảng 0–100.

Đây là baseline tham chiếu, không mặc định coi bộ trọng số này là tối ưu.

### 9.2. Skill Matching

Phân tích:

- Required skills.
- Matched skills.
- Missing skills.
- Nice-to-have skills.
- Matched tools.
- Skill aliases.
- Skill relevance.

Phân biệt rõ kỹ năng bắt buộc và kỹ năng ưu tiên.

Nếu một kỹ năng được suy ra bằng phương pháp semantic matching, phải lưu bằng chứng và mức độ tin cậy phù hợp.

### 9.3. Experience Matching

- So sánh số năm kinh nghiệm của ứng viên với yêu cầu JD.
- Xác định kinh nghiệm có liên quan đến vị trí tuyển dụng.
- Phân biệt tổng số năm kinh nghiệm và relevant experience.
- Xử lý khoảng thời gian làm việc bị trùng.
- Xử lý công việc đang làm dựa trên ngày hiện tại, không hardcode năm.
- Hỗ trợ Internship, Fresher, Junior, Middle, Senior và Lead.

Không cộng trùng kinh nghiệm từ các khoảng thời gian làm việc chồng lấn.

Không coi việc parser không trích xuất được kinh nghiệm là bằng chứng ứng viên không có kinh nghiệm.

### 9.4. Text Similarity

Triển khai baseline:

- Text preprocessing.
- TF-IDF Vectorization.
- Cosine Similarity.

Đánh giá hạn chế của TF-IDF đối với văn bản tiếng Việt, từ đồng nghĩa và ngữ cảnh chuyên môn.

Khi baseline ổn định, nghiên cứu nâng cấp:

- Sentence Transformers.
- Multilingual Embeddings.
- Semantic Similarity.
- Vector Search.
- Hybrid Retrieval.

Không thay thế thuật toán hiện tại bằng LLM hoặc embedding model một cách tùy tiện nếu chưa có kết quả benchmark.

### 9.5. Location Matching

Phân tích:

- Địa điểm ứng viên.
- Địa điểm tuyển dụng.
- Onsite.
- Hybrid.
- Remote.
- Khả năng làm việc tại địa điểm khác nếu ứng viên cung cấp thông tin.

Xử lý trường hợp thiếu dữ liệu một cách minh bạch.

### 9.6. Configurable Scoring

Không hardcode toàn bộ trọng số trong nhiều file khác nhau.

Tạo scoring configuration hỗ trợ:

- Configurable weights.
- Algorithm version.
- Matching threshold.
- Feature configuration.
- Score normalization.

Mỗi kết quả matching cần lưu phiên bản thuật toán và cấu hình đã sử dụng để hỗ trợ khả năng truy vết, tái lập kết quả và đánh giá mô hình.

### 9.7. Explainable Matching

Kết quả matching phải cung cấp tối thiểu:

- Overall score.
- Skill score.
- Experience score.
- Similarity score.
- Location score.
- Matched skills.
- Missing skills.
- Nice-to-have matches.
- Relevant experience.
- Category match.
- Seniority match.
- Evidence snippets.
- Strengths.
- Improvement suggestions.
- Algorithm version.
- Matched at.

Không chỉ trả về một con số phần trăm mà không giải thích được nguồn gốc của kết quả.

---

## 10. CV Evaluation & Improvement Report

Xây dựng báo cáo phân tích CV dựa trên cấu trúc tham chiếu:

1. Content.
2. Skills.
3. Format.
4. Profile.
5. Style.

Mỗi nhóm đánh giá cần có:

- Evaluation criteria.
- Status.
- Findings.
- Evidence.
- Improvement suggestions.

Báo cáo tổng thể bao gồm:

- Matching Score.
- Score Breakdown.
- CV Strengths.
- Missing Skills.
- Skill Gap Analysis.
- Experience Gap Analysis.
- Relevant Keywords.
- Evidence Snippets.
- Actionable Recommendations.

Các đề xuất phải có căn cứ từ dữ liệu CV và JD.

Không khuyến khích ứng viên khai báo kỹ năng hoặc kinh nghiệm không thực sự sở hữu.

Phân biệt rõ:

- Độ phù hợp của CV với một JD.
- Chất lượng trình bày CV.
- Độ chính xác của thuật toán matching.
- Độ đầy đủ của dữ liệu parser.

Không đánh đồng các khái niệm này.

---

## 11. Recommendation Engine

Phát triển hệ thống đề xuất việc làm cho ứng viên dựa trên CV đã phân tích.

Quy trình:

Candidate CV → Structured Profile → Retrieve Eligible Jobs → Matching Engine → Ranking → Personalized Recommendations.

Yêu cầu:

- Chỉ đề xuất các tin tuyển dụng đang hoạt động và chưa hết hạn.
- Sắp xếp theo mức độ phù hợp.
- Hiển thị lý do đề xuất.
- Hiển thị điểm matching.
- Phân biệt việc làm phù hợp cao, trung bình và thấp.
- Cho phép tìm kiếm và lọc kết quả.
- Cập nhật đề xuất khi CV hoặc JD thay đổi.
- Không chạy lại toàn bộ matching không cần thiết.
- Sử dụng caching hoặc lưu kết quả phù hợp với kiến trúc hiện tại.

Đồng thời xây dựng Candidate Ranking dành cho recruiter dựa trên từng JD.

---

## 12. Background Processing Architecture

Không xử lý tất cả các tác vụ nặng ngay trong HTTP request.

Tách biệt các tác vụ:

- CV extraction.
- OCR processing.
- JD parsing.
- CV–JD matching.
- Batch matching.
- Candidate ranking.
- Job recommendation generation.

Thiết kế theo mô hình asynchronous processing.

Pipeline đề xuất:

API Request → Validate Request → Create Processing Task → Message Queue → Worker → Process Document → Persist Result → Update Status → Frontend Status Update.

Yêu cầu:

- Idempotency.
- Retry mechanism.
- Exponential backoff.
- Dead Letter Queue.
- Failure handling.
- Processing timeout.
- Concurrency control.
- Task deduplication.
- Task progress tracking.
- Structured error messages.
- Monitoring.

Không sử dụng background task phụ thuộc vào vòng đời của Lambda invocation cho những công việc cần đảm bảo hoàn thành.

Frontend phải hiển thị trạng thái xử lý thực tế thay vì sử dụng loading giả lập.

---

## 13. Database & Data Model Refactoring

Phân tích database hiện tại trước khi đưa ra schema mới.

Thiết kế hoặc chuẩn hóa các domain entities tương đương:

- Users.
- Roles.
- Candidates.
- Recruiters.
- Companies.
- CVs.
- CV Versions.
- Parsed CV Data.
- Jobs.
- Parsed JD Data.
- Applications.
- Application Status History.
- Matching Results.
- Matching Runs.
- Processing Tasks.
- Skill Taxonomy.
- Conversations.
- Messages.
- Notifications.
- Audit Logs.

Không bắt buộc mỗi entity phải tương ứng với một table hoặc collection riêng.

Xác định rõ:

- Entity relationships.
- Primary keys.
- Foreign keys hoặc logical references.
- Unique constraints.
- Indexes.
- Access patterns.
- Ownership.
- Lifecycle.
- Data retention.
- Data validation.

Nếu hệ thống sử dụng DynamoDB, hãy thiết kế theo access patterns thay vì sao chép trực tiếp schema MongoDB hoặc relational database.

Không thay đổi database chỉ để giống repository tham chiếu.

Mỗi thay đổi schema phải có migration strategy và bảo toàn dữ liệu hiện tại.

---

## 14. AWS Cloud-native Architecture

Đồ án hiện tại đang sử dụng AWS. Không chuyển sang Azure hoặc Vercel chỉ vì repository tham chiếu sử dụng các nền tảng này.

Trước tiên, kiểm tra chính xác AWS infrastructure hiện tại.

Sau đó, đề xuất Target Architecture dựa trên các dịch vụ phù hợp với nhu cầu thực tế.

Các lựa chọn có thể cân nhắc:

### Presentation Layer

- Amazon S3.
- Amazon CloudFront.
- AWS Amplify Hosting nếu phù hợp.

### Identity & Access Management

- Amazon Cognito hoặc cơ chế authentication hiện tại.
- AWS IAM Roles.
- Least Privilege Policies.

### API & Compute

- Amazon API Gateway.
- AWS Lambda.
- Lambda Function URL nếu đáp ứng yêu cầu bảo mật và nghiệp vụ.
- Amazon ECS Fargate dành cho workload không phù hợp với Lambda.

### Document Storage

- Amazon S3.
- Private Buckets.
- Presigned URLs.
- Encryption at rest.
- Lifecycle Policies.

### Asynchronous Processing

- Amazon SQS.
- AWS Lambda Workers.
- SQS Dead Letter Queue.
- Amazon EventBridge.
- AWS Step Functions nếu quy trình thực sự cần orchestration.

### Document Intelligence

- PDF and DOCX parsing libraries.
- OCR tools.
- Amazon Textract nếu đáp ứng ngôn ngữ, định dạng và ngân sách.

### Database

Tiếp tục sử dụng database hiện tại nếu phù hợp.

Cân nhắc DynamoDB, RDS hoặc các giải pháp khác dựa trên access patterns, workload và chi phí, không dựa trên số lượng AWS services có thể tích hợp.

### Monitoring & Security

- Amazon CloudWatch.
- AWS CloudTrail.
- AWS Secrets Manager hoặc Systems Manager Parameter Store.
- AWS KMS khi phù hợp.
- AWS Budgets.

### Infrastructure as Code

Tái sử dụng IaC hiện tại hoặc lựa chọn công cụ phù hợp:

- AWS SAM.
- AWS CDK.
- Terraform.

Không sử dụng đồng thời nhiều IaC framework nếu không có lý do rõ ràng.

Ưu tiên:

- Serverless-first khi phù hợp.
- Cost optimization.
- Security.
- Scalability.
- Reliability.
- Operational simplicity.
- Khả năng triển khai trong phạm vi ngân sách đồ án sinh viên.

Không tự ý tạo tài nguyên AWS có tính phí, deploy production hoặc thay đổi tài nguyên đang hoạt động khi chưa có sự cho phép.

---

## 15. Security & Privacy

CV là tài liệu chứa dữ liệu cá nhân, vì vậy cần xem bảo mật và quyền riêng tư là yêu cầu cốt lõi.

Kiểm tra và hoàn thiện:

- Authentication.
- Authorization.
- Role-based Access Control.
- Resource Ownership Validation.
- Tenant Isolation.
- Input Validation.
- File Validation.
- MIME Type Validation.
- File Size Limit.
- Rate Limiting.
- Secure File Storage.
- Encryption in Transit.
- Encryption at Rest.
- Secure Secret Management.
- CORS Configuration.
- Token Expiration.
- Audit Logging.

Ngăn chặn:

- Broken Object Level Authorization (BOLA).
- IDOR.
- Unauthorized CV Access.
- Unauthorized Matching Result Access.
- Privilege Escalation.
- Injection.
- Insecure File Upload.
- Sensitive Data Exposure.

Không dựa vào việc ẩn button trên frontend để thực hiện authorization.

Authorization phải được thực thi ở backend.

Không lưu access key, secret key, JWT secret hoặc credentials trực tiếp trong source code.

Không ghi toàn bộ nội dung CV, access token hoặc thông tin cá nhân nhạy cảm vào application logs.

Matching engine không được sử dụng giới tính, tuổi, ảnh chân dung, chủng tộc, tôn giáo hoặc các thuộc tính cá nhân không liên quan đến công việc để tính điểm tuyển dụng.

---

## 16. Frontend Refactoring & UI/UX

Giữ nguyên visual identity của JD Match CV hiện tại.

Bao gồm:

- Bảng màu xanh lá.
- Typography.
- Background.
- Border radius.
- Spacing.
- Navigation.
- Phong cách minimal và professional.
- Giao diện tiếng Việt.

Không sao chép giao diện repository tham chiếu.

Chỉ redesign component khi thực sự cần thiết để hỗ trợ chức năng hoặc cải thiện trải nghiệm người dùng.

### Frontend Architecture

Chuẩn hóa:

- Reusable Components.
- Feature-based Modules.
- API Client.
- Authentication State.
- Route Guards.
- Error Handling.
- Form Validation.
- Loading States.
- Empty States.
- Error States.
- Responsive Layout.
- Accessibility.
- Data Formatting Utilities.

Loại bỏ hardcoded business logic trong UI.

Các dữ liệu nghiệp vụ phải được lấy từ nguồn dữ liệu thực tế thông qua API hoặc data layer phù hợp.

### Bảo toàn các yêu cầu giao diện đã thống nhất

Trang chi tiết việc làm:

- Hiển thị "Hạn nộp hồ sơ: DD/MM/YYYY" cùng hàng với tên công ty, căn phải phía trên thẻ Kinh nghiệm.
- Hiển thị "Ngày đăng tin" trong thẻ Thông tin chung.
- Giữ nguyên bố cục chi tiết việc làm hiện tại.

Trang danh sách việc làm:

- Hiển thị "Kinh nghiệm: Không yêu cầu" thay vì "Kinh nghiệm: Không yêu cầu kinh nghiệm".
- Không được bỏ tiền tố "Kinh nghiệm:".
- Giữ nguyên các trường hợp "Kinh nghiệm: 2+ năm", "Kinh nghiệm: 2–4 năm" và các giá trị tương đương.
- Hiển thị "Đăng hôm nay", "Đăng 1 ngày trước" hoặc "Đăng N ngày trước".
- Đặt thời gian đăng ở góc dưới bên phải Job Card, cùng hàng với mức lương.
- Tính toán động từ ngày đăng thực tế theo múi giờ Asia/Ho_Chi_Minh.
- Giữ nguyên bố cục hai cột trên desktop và responsive trên mobile.

Không làm mất các tính năng hoặc dữ liệu đã tồn tại trong hệ thống.

---

## 17. API Design & Integration

Chuẩn hóa API theo nghiệp vụ.

Các nhóm API:

- Authentication API.
- User API.
- Company API.
- Candidate API.
- Recruiter API.
- CV API.
- Document Parsing API.
- Job API.
- Matching API.
- Recommendation API.
- Application API.
- Messaging API.
- Notification API.
- Admin API.

Yêu cầu:

- Request validation.
- Response schemas.
- Consistent error handling.
- HTTP status codes phù hợp.
- Pagination.
- Filtering.
- Sorting.
- Resource ownership.
- API documentation.
- OpenAPI Specification khi phù hợp.
- Backward compatibility.

Không expose trực tiếp database entities hoặc trường dữ liệu nhạy cảm qua API.

Mọi breaking change cần được ghi nhận và có kế hoạch migration cho frontend.

---

## 18. Model Evaluation & Research Methodology

Vì đây là một đồ án liên quan đến CV–JD Matching, cần có phương pháp đánh giá thuật toán một cách khoa học.

### 18.1. Evaluation Dataset

Xây dựng dataset gồm:

- CV samples.
- JD samples.
- Labeled CV–JD pairs.
- Relevant candidates.
- Non-relevant candidates.
- Human-reviewed relevance labels.

Sử dụng dữ liệu công khai phù hợp giấy phép hoặc dữ liệu tổng hợp, ẩn danh.

Không đưa CV thật chứa thông tin cá nhân vào public repository khi chưa có quyền sử dụng.

### 18.2. Baseline Comparison

Đánh giá và so sánh các phương pháp khả thi:

- Keyword Matching.
- Rule-based Matching.
- TF-IDF + Cosine Similarity.
- Hybrid Weighted Matching.
- Semantic Embedding Matching.
- Hybrid Semantic Matching.

Không bắt buộc triển khai tất cả nếu vượt phạm vi đồ án. Cần có ít nhất baseline và phương pháp cải tiến để so sánh nếu thực hiện nghiên cứu thuật toán.

### 18.3. Evaluation Metrics

Tùy theo bài toán và loại nhãn, lựa chọn các chỉ số phù hợp:

- Accuracy.
- Precision.
- Recall.
- F1-score.
- Precision@K.
- Recall@K.
- Mean Reciprocal Rank (MRR).
- Mean Average Precision (MAP).
- NDCG.
- Matching Latency.
- Document Processing Latency.
- Skill Extraction Precision and Recall.

Tạo evaluation scripts có khả năng chạy lại và tái lập kết quả.

Không sử dụng Matching Score làm Accuracy của mô hình.

Không tự tạo số liệu thực nghiệm hoặc báo cáo kết quả chưa thực sự chạy.

Nếu chưa có ground truth dataset, hãy xác định đây là hạn chế và xây dựng kế hoạch đánh giá.

### 18.4. Experiment Tracking

Lưu:

- Dataset version.
- Algorithm version.
- Configuration.
- Evaluation metrics.
- Execution time.
- Experiment notes.

Mục tiêu là giúp đồ án có giá trị về mặt nghiên cứu, không chỉ trình diễn giao diện.

---

## 19. Testing Strategy

Xây dựng hệ thống kiểm thử theo nhiều cấp độ.

### Unit Testing

- CV Parser.
- JD Parser.
- Skill Normalization.
- Experience Extraction.
- Matching Engine.
- Date Utilities.
- Business Rules.
- Authorization Policies.

### Integration Testing

- API với database.
- Document upload.
- Document processing.
- Queue và worker.
- Matching persistence.
- Application workflow.
- Authentication and authorization.

### End-to-End Testing

Kiểm thử quy trình ứng viên:

Register → Login → Upload CV → Parse CV → Browse Jobs → View Matching Report → Apply → Track Application.

Kiểm thử quy trình nhà tuyển dụng:

Login → Manage Company → Upload JD → Review Parsed JD → Publish Job → Receive Applications → Rank Candidates → Update Application Status.

Kiểm thử quy trình quản trị viên:

Login → Manage Users → Manage Jobs → Monitor Processing → View Audit Logs.

### Non-functional Testing

- Performance testing.
- Security testing.
- Concurrent request testing.
- Failure recovery.
- Duplicate task handling.
- Large document handling.
- Responsive UI testing.

Kiểm tra các trường hợp CV rỗng, PDF scan, file lỗi, thiếu JD skills, thiếu kinh nghiệm, không có địa điểm, tin hết hạn, xử lý lại task và truy cập trái phép.

Không tuyên bố test passed nếu chưa thực sự chạy test.

---

## 20. DevOps & CI/CD

Chuẩn hóa quy trình phát triển và triển khai.

Yêu cầu:

- Git branch management.
- Conventional Commits.
- Environment separation.
- Dependency management.
- Reproducible local setup.
- Automated linting.
- Type checking.
- Unit tests.
- Integration tests.
- Build validation.
- Dependency security scanning.
- Infrastructure validation.
- Deployment automation.
- Rollback strategy.

Phân biệt môi trường:

- Development.
- Testing.
- Staging.
- Production.

Không commit credentials hoặc dữ liệu nhạy cảm.

Không sử dụng `git reset --hard`, force push, xóa branch, xóa database hoặc ghi đè những thay đổi chưa commit của tôi.

Kiểm tra git status trước khi thực hiện refactoring.

---

## 21. Technical Documentation

Cập nhật tài liệu để phục vụ cả quá trình phát triển và báo cáo đồ án.

Tạo hoặc chuẩn hóa các tài liệu sau theo cấu trúc repository hiện tại:

- `README.md`
- `docs/PROJECT_OVERVIEW.md`
- `docs/SYSTEM_ARCHITECTURE.md`
- `docs/GAP_ANALYSIS.md`
- `docs/REFACTORING_PLAN.md`
- `docs/DATA_MODEL.md`
- `docs/API_DOCUMENTATION.md`
- `docs/CV_PARSING_PIPELINE.md`
- `docs/JD_PARSING_PIPELINE.md`
- `docs/MATCHING_ALGORITHM.md`
- `docs/AWS_ARCHITECTURE.md`
- `docs/SECURITY_DESIGN.md`
- `docs/TESTING_STRATEGY.md`
- `docs/MODEL_EVALUATION.md`
- `docs/DEPLOYMENT_GUIDE.md`
- `docs/CHANGELOG.md`

Bổ sung các sơ đồ:

- System Context Diagram.
- Use Case Diagram.
- Container Diagram.
- Component Diagram.
- Database ERD hoặc logical data model.
- CV Processing Flow.
- JD Processing Flow.
- CV–JD Matching Flow.
- Application Sequence Diagram.
- AWS Architecture Diagram.
- CI/CD Workflow.

Tài liệu cần phân biệt rõ:

- Current Architecture (As-Is).
- Target Architecture (To-Be).
- Implemented Features.
- Planned Features.
- Experimental Features.
- Known Limitations.

Các sơ đồ phải phản ánh đúng kiến trúc đã triển khai, không trình bày tính năng dự kiến như thể đã hoàn thành.

---

## 22. Implementation Roadmap

Triển khai theo từng phase, không refactor toàn bộ hệ thống một cách đột ngột.

### Phase 0 — Audit & Architecture Planning

- Analyze current codebase.
- Analyze reference repository.
- Gap analysis.
- Establish architecture.
- Define acceptance criteria.
- Establish regression test baseline.

### Phase 1 — Foundation Refactoring

- Code organization.
- Shared utilities.
- Configuration.
- Data models.
- API contracts.
- Authentication and authorization.
- Error handling.

### Phase 2 — Document Intelligence

- CV upload.
- JD upload.
- Text extraction.
- OCR.
- Information extraction.
- Skill normalization.
- Structured data persistence.

### Phase 3 — Matching Intelligence

- Baseline matching.
- Scoring configuration.
- Explainable matching.
- Skill gap analysis.
- CV improvement report.
- Candidate ranking.
- Job recommendation.

### Phase 4 — Recruitment Workflow

- Candidate features.
- Recruiter features.
- Company management.
- Applicant Tracking System.
- Notifications.
- Administration.

### Phase 5 — Cloud-native Processing

- Secure document storage.
- Asynchronous processing.
- Queue and workers.
- Retry mechanism.
- DLQ.
- Monitoring.
- Infrastructure as Code.

### Phase 6 — Evaluation & Optimization

- Evaluation dataset.
- Baseline comparison.
- Algorithm benchmarking.
- Performance optimization.
- Security hardening.
- Cost optimization.

### Phase 7 — Final Integration & Documentation

- Integration testing.
- End-to-end testing.
- Regression testing.
- Documentation.
- Deployment readiness.
- Final system review.

Đây là roadmap định hướng. Sau khi audit, điều chỉnh thứ tự các phase dựa trên trạng thái thực tế và dependency giữa các module.

---

## 23. Execution Rules

Trong quá trình phát triển, bắt buộc tuân thủ:

1. Không tạo một dự án mới để thay thế đồ án hiện tại.
2. Không sao chép nguyên repository tham chiếu.
3. Kiểm tra giấy phép trước khi tái sử dụng mã nguồn bên ngoài; nếu không có giấy phép phù hợp, chỉ tham khảo kiến trúc và tự triển khai.
4. Không thay đổi technology stack nếu không có lý do kỹ thuật rõ ràng.
5. Không phá vỡ các chức năng đang hoạt động.
6. Không redesign toàn bộ frontend.
7. Không hardcode dữ liệu nghiệp vụ.
8. Không sử dụng mock data để che giấu chức năng chưa hoàn thành.
9. Không để frontend và backend sử dụng data contracts không đồng nhất.
10. Không thêm dependency không cần thiết.
11. Không overengineer hệ thống.
12. Không ghi đè thay đổi hiện tại của tôi.
13. Không tạo kết quả benchmark hoặc test giả.
14. Không tự ý deploy production hoặc thay đổi cloud infrastructure đang hoạt động.
15. Phải kiểm thử sau mỗi nhóm thay đổi.
16. Phải cập nhật documentation đồng bộ với implementation.
17. Nếu phát hiện hạn chế của repository tham chiếu, hãy cải tiến thay vì sao chép hạn chế đó.
18. Ưu tiên hoàn thiện hệ thống hoạt động end-to-end trước khi bổ sung những tính năng nâng cao.

Không chỉ tạo file, folder hoặc interface rỗng để mô phỏng kiến trúc.

Mỗi module được triển khai phải có business logic thực tế, kết nối được với hệ thống và có khả năng kiểm thử.

---

## 24. Acceptance Criteria — Definition of Done

Đồ án được xem là đạt mục tiêu khi:

- Ứng viên có thể đăng ký, đăng nhập và quản lý CV.
- CV có thể được trích xuất thành dữ liệu có cấu trúc.
- Recruiter có thể tạo hoặc upload JD.
- JD có thể được phân tích và xác nhận trước khi publish.
- Hệ thống có thể tính Matching Score từ dữ liệu thực.
- Matching Score có thể giải thích được.
- Ứng viên nhận được báo cáo phân tích CV và đề xuất việc làm.
- Recruiter có thể xếp hạng ứng viên.
- Quy trình ứng tuyển hoạt động end-to-end.
- Administrator có thể quản lý và giám sát hệ thống.
- Role-based authorization được thực thi ở backend.
- Dữ liệu CV được lưu trữ an toàn.
- Các tác vụ xử lý nặng có cơ chế xử lý phù hợp.
- Hệ thống có khả năng phục hồi lỗi xử lý.
- Frontend và backend hoạt động đồng bộ.
- Các chức năng cũ không bị regression.
- Có kết quả kiểm thử thực tế.
- Có phương pháp đánh giá thuật toán rõ ràng.
- Có tài liệu kiến trúc và triển khai đầy đủ.
- Hệ thống có thể triển khai trên AWS trong phạm vi ngân sách hợp lý.

---

## 25. Final Deliverables

Sau mỗi phase, cung cấp báo cáo:

- Phase objective.
- Implementation summary.
- Files created.
- Files modified.
- Files removed.
- Architecture changes.
- Data model changes.
- API changes.
- UI changes.
- Security improvements.
- Test commands executed.
- Actual test results.
- Known issues.
- Remaining tasks.
- Next phase dependencies.

Duy trì một development roadmap trong repository với trạng thái từng task:

- TODO.
- IN PROGRESS.
- IMPLEMENTED.
- VERIFIED.
- BLOCKED.

Chỉ đánh dấu VERIFIED khi có bằng chứng kiểm thử hoặc xác minh thực tế.

---

## 26. Start Execution

Bây giờ hãy bắt đầu bằng Phase 0.

Đọc toàn bộ codebase hiện tại của tôi và repository tham chiếu:

https://github.com/thaikhang113/cv_jd_mapping

Sau đó:

1. Xác định mục đích, kiến trúc, quy trình và kết quả của repository tham chiếu.
2. Đánh giá hệ thống hiện tại của tôi.
3. Thực hiện Gap Analysis.
4. Xác định những chức năng cần giữ nguyên, tái cấu trúc, cải tiến và bổ sung.
5. Thiết kế Target System Architecture phù hợp với AWS.
6. Xây dựng Data Processing Pipeline.
7. Thiết kế Matching Engine và Evaluation Strategy.
8. Xây dựng implementation roadmap theo mức độ ưu tiên.
9. Tạo tài liệu kỹ thuật cần thiết trong repository.
10. Bắt đầu triển khai các phase theo thứ tự dependency.

Không dừng lại ở việc phân tích hoặc đưa ra kế hoạch chung chung.

Hãy trực tiếp thực hiện những thay đổi khả thi trong codebase sau khi hoàn thành audit và thiết lập phương án bảo toàn hệ thống.

Nếu thiếu quyền truy cập, dữ liệu hoặc công cụ cần thiết, hãy ghi rõ blocker, hoàn thành những phần có thể thực hiện và không giả lập kết quả.

Đối với các thay đổi có tính phá hủy, migration dữ liệu quan trọng, thay đổi cloud infrastructure hoặc phát sinh chi phí, phải trình bày phương án và chờ tôi xác nhận.

Mục tiêu cuối cùng là xây dựng JD Match CV trở thành một Intelligent Recruitment Platform có kiến trúc bài bản, nghiệp vụ hoàn chỉnh, thuật toán matching có thể đánh giá khoa học và khả năng triển khai thực tế trên AWS.

Repository tham chiếu là baseline để học hỏi và cải tiến, không phải giới hạn phát triển của đồ án.

## 27. Continuous Development & Context Preservation

Trong toàn bộ quá trình phát triển, hãy xem Master Prompt này là tài liệu yêu cầu kỹ thuật tổng thể của dự án (Project Technical Specification).

- Lưu các yêu cầu kỹ thuật vào repository để duy trì context giữa nhiều phiên làm việc.
- Duy trì một Single Source of Truth cho kiến trúc, business logic, data contracts và tiến độ phát triển.
- Ghi nhận các quyết định kiến trúc quan trọng thông qua Architecture Decision Records (ADR).
- Chia mỗi phase thành các task nhỏ, có phạm vi và acceptance criteria rõ ràng.
- Hoàn thành, tích hợp và kiểm thử từng task trước khi chuyển sang task tiếp theo.
- Không triển khai hàng loạt tính năng thiếu hoàn chỉnh chỉ để đáp ứng số lượng yêu cầu.
- Trước mỗi lần chỉnh sửa, kiểm tra trạng thái thực tế của codebase và các quyết định kỹ thuật đã được thống nhất.
- Không tự ý thay đổi những quyết định kiến trúc trước đó nếu chưa có lý do kỹ thuật và đánh giá tác động.
- Khi chuyển sang phiên làm việc mới hoặc context bị rút gọn, phải đọc lại tài liệu dự án, roadmap, ADR, changelog và tiến độ hiện tại trước khi tiếp tục.
- Phân biệt rõ Must-have, Should-have và Nice-to-have để kiểm soát phạm vi đồ án.
- Ưu tiên chất lượng, tính ổn định, khả năng tích hợp và tính hoàn chỉnh của hệ thống hơn số lượng tính năng.

Master Prompt là định hướng phát triển dài hạn, không phải yêu cầu triển khai tất cả chức năng trong một lần thực thi.

Mọi thay đổi phải phục vụ mục tiêu chung của đồ án, bảo toàn những thành phần đang hoạt động và đảm bảo tính nhất quán xuyên suốt quá trình phát triển.

### Giới hạn thực thi bổ sung của người dùng

“đồng thời trong quá trình thực hiện thay đổi, yêu cầu chỉ hoạt động ở local, không được deploy lên aws nếu như chưa xin phép, kiểm thử và đưa ra được mức chi phí có thể phát sinh”

Ghi nhận ngày 29/11/2026. Yêu cầu này áp dụng cho công việc tiếp theo, thay giới hạn phê duyệt triển khai cũ. Chi tiết vận hành: ADR 0001.

### Bổ sung quy trình Git — 29/11/2026

“từ từ, cậu hoàn thành xong 1 phase thì cậu push lên git, nhớ 1 phase là 1 nhánh, đồng thời đừng thêm codex vào tên nhánh, làm như người thật”

Mỗi phase hoàn thành và kiểm thử mới commit/push nhánh riêng; tên nhánh mô tả phase, không có tiền tố codex. Phê duyệt push không thay quyền deploy AWS; không tự merge main. ADR 0005 ghi quy trình tích hợp.

### Điều chỉnh phạm vi bàn giao — 30/11/2026

Theo yêu cầu mới của người dùng: NLP/matching nâng cao chỉ đưa vào mục dự kiến do thời gian; bản hiện tại không được giới thiệu như NLP model đã hoàn thiện. Giữ chức năng parser/keyword rubric cũ và giới hạn ADR0010. Tập trung nền tảng tuyển dụng và tác vụ AWS liên quan trực tiếp, không triển khai mọi service được cân nhắc trong Master Prompt.

Roadmap tổng thể giữ Phase0–7 tại mục22; task/nhánh kỹ thuật đã mang số8–10 không mở rộng số phase tổng thể. [ADR0018](adr/0018-delivery-scope-and-aws-service-inventory.md) ghi quyết định; [AWS_SERVICE_INVENTORY.md](AWS_SERVICE_INVENTORY.md) là nguồn chủ danh sách AWS services/gaps/phạm vi rút gọn. Cloud proposal vẫn cần kiểm thử, chi phí và phê duyệt mới; không tự deploy hoặc xóa tài nguyên.
