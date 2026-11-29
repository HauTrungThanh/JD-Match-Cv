# Worklog evidence — ngày thu khác ngày thực hiện

Cập nhật 30/11/2026, Asia/Ho_Chi_Minh. Chủ đề 12 tuần tại mục15 V2 là khung biên tập, không phải lịch sử đã hoàn thành. Không sửa timestamps hoặc gán screenshot hiện tại về tuần trước.

## Nhãn bằng chứng

- **VERIFIED:** trực tiếp kiểm tra được trong phạm vi ghi rõ.
- **RECONSTRUCTED:** tổng hợp từ tài liệu/bằng chứng còn lưu, không quan sát độc lập toàn bộ hoạt động gốc.
- **SELF-REPORTED:** người dùng xác nhận hoạt động, thiếu căn cứ độc lập.
- **PLANNED:** chưa thực hiện, dự kiến làm.
- **NOT VERIFIED:** chưa đủ căn cứ, không ghi như đã học/thực hành.

## Evidence inventory

| ID | Hoạt động / ngày thực hiện | Ngày thu | Nguồn / tuần / service / module | Nhãn | File/URL và giới hạn |
|---|---|---|---|---|---|
| E01 | Commits nhìn thấy sớm nhất 28–29/11/2026 |30/11| Git metadata, W10, capstone | VERIFIED metadata | `git log --all --reverse`; oldest`5f71148`. Không chứng minh ngày tạo GitHub repo hay học tập các tuần trước |
| E02 | Main là Basic backup do người dùng xác nhận30/11; code main29/11 |30/11| User confirmation+local/remote SHA, W11, Git | VERIFIED SHA / SELF-REPORTED vai trò backup | `main@46b4cdc`; remote read đúng SHA, không merge refactor |
| E03 | Checkpoint trước chỉnh code30/11 |30/11| Bundle +9doc hashes, W11 | VERIFIED local | `.local/checkpoints/intermediate-v2-before-audit/`; ignored, không chứa DB/CV/auth files người dùng |
| E04 | Basic adapter+Current persistence30/11 |30/11|4process synthetic, W11, SQLite | VERIFIED local | [raw](../verification/2026-11-30-intermediate-v2-persistence.json); không chứng minh AWS redeploy |
| E05 | Regression baseline và HTTP fixes30/11 |30/11| Node tests/lint/types/build, W11 | VERIFIED local | [baseline70](../verification/2026-11-30-intermediate-v2-baseline-check.txt), [HTTP5](../verification/2026-11-30-intermediate-v2-http-test.txt), [final75 sau CSS](../verification/2026-11-30-intermediate-v2-check-final.txt) |
| E06 | Responsive/business samples30/11 |30/11| Browser synthetic, W11, public/auth/HR | VERIFIED samples | [observations ban đầu](../verification/2026-11-30-intermediate-v2-browser.json), [HR4viewport sau sửa clipping](../verification/2026-11-30-intermediate-v2-browser-after.json); ảnh trước/sau tại SYSTEM_AUDIT. Không full E2E/WCAG |
| E07 | AWS deployment ghi nhận29/11 |30/11| Existing deployment documentation, W10, Lambda/S3/DDB/IAM/CW/SQS/Budgets | RECONSTRUCTED | [DEPLOY-AWS](../DEPLOY-AWS.md); chưa kiểm tra account/logs hiện tại. Không nâng nhãn live VERIFIED bằng cách chỉ đọc tài liệu |
| E08 | Nghiên cứu skill/style.css30/11 |30/11| Source/skill hashes, W11, frontend | VERIFIED đã đọc source | [DESIGN_SYSTEM](../DESIGN_SYSTEM.md), [FRONTEND_AUDIT](../FRONTEND_AUDIT.md). Không chứng minh người dùng đã học skill từ tuần trước |
| E09 | Matching V2/AWS Intermediate design30/11 |30/11| Proposal, W11, architecture | VERIFIED tài liệu / PLANNED runtime | [MATCHING_ALGORITHM](../MATCHING_ALGORITHM.md), [PROJECT_SCOPE](../PROJECT_SCOPE.md). Chưa có engine/accuracy/rollout mới |
| E10 | Fundamentals/IAM/network học tuần1–9 |Chưa thu| Notes/cert/workshop/user confirmation chưa có | NOT VERIFIED | Không gán Git28/11 hoặc ảnh30/11 thành evidence cho những tuần này |

## Khung 12 tuần theo mốc người dùng từng cung cấp

Mốc kỳ thực tập:21/09/2026–21/12/2026. Khoảng này dài91ngày chênh lệch (92ngày nếu tính cả hai đầu), tức13tuần+1ngày tính bao gồm; không đúng12tuần84ngày. Dùng12nhóm chủ đề đến13/12 và phần tổng kết14–21/12 tạm thời; cần xác nhận lịch mẫu trước xuất bản cuối, không lén đổi duration.

| Tuần / ngày | Chủ đề biên tập gợi ý | Trạng thái thực tế và việc cần xác nhận |
|---|---|---|
|1 ·21–27/09| Cloud fundamentals, chương trình FCJ/portal/account onboarding | NOT VERIFIED; cần notes/portal/workshop hoặc xác nhận thực tế, không tự tạo account evidence |
|2 ·28/09–04/10| IAM, roles/policies, shared responsibility | NOT VERIFIED; chưa có evidence học/practice |
|3 ·05–11/10| VPC/DNS/HTTPS/client-server/API concepts | NOT VERIFIED; không gán VPC là service đã triển khai dự án |
|4 ·12–18/10| Lambda/serverless/Function URL; so sánh compute | NOT VERIFIED |
|5 ·19–25/10| S3/private object storage, SQLite/NoSQL/DynamoDB | NOT VERIFIED; kiểm tra persistence mới30/11 thuộcW11 |
|6 ·26/10–01/11| CloudWatch/CloudTrail/Budgets/reliability | NOT VERIFIED; không truy cập CloudTrail hoặc portal cá nhân trong audit |
|7 ·02–08/11| Phân tích bài toán tuyển dụng/reference/workflows | NOT VERIFIED ngày thực hiện; docs hiện tại không đủ gán ngược |
|8 ·09–15/11| Architecture/data model/PDF-DOCX | NOT VERIFIED; có thể viết kiến thức tổng hợp với ngày thu thật nếu mẫu cho phép |
|9 ·16–22/11| Rule matching/aliases/weighted scoring, NLP future | NOT VERIFIED lịch sử; không nói engineV2 đã chạy |
|10 ·23–29/11| Capstone/code/AWS records theo ngày thực tế | Commits28–29/11 có metadata; cloud records RECONSTRUCTED, không toàn tuần VERIFIED |
|11 ·30/11–06/12| Reconciliation, persistence, source/UI/security tests | Đang diễn ra; ngày30/11 có E02–E09. Ngày sau30/11 vẫn PLANNED |
|12 ·07–13/12| Integration/demo/docs/evidence/future review | PLANNED toàn bộ tại ngày thu30/11 |
| Tổng kết ·14–21/12 | Bổ sung/bàn giao theo duration thật | PLANNED; cần chốt cách trình bày với mẫu12tuần |

## Thu bằng chứng tiếp theo

Chỉ thu trong phạm vi được phép: Git thật, source/tests tổng hợp, screenshots mới có ngày; AWS read-only sau duyệt và lab do người dùng thực hiện/xác nhận. Notes/Skill Builder/portal/browser history cá nhân phải do người dùng cung cấp hoặc cho phép rõ. Không mở cache hoặc thu personal history để lấp tuần trống.

Cần người dùng xác nhận: hoạt động thực sự từng tuần1–9, ngày tạo/tạo lại AWS account nếu có, notes/chứng chỉ/workshop còn lưu, quy tắc đơn vị đánh giá về self-reported và khoảng thời gian12tuần so với duration. Không cần xác nhận lại main backup, đã chốt.

Nguồn học gợi ý và trạng thái riêng: [LEARNING_RESOURCES](LEARNING_RESOURCES.md). Chưa viết12bài như nhật ký đã hoàn thành khi chưa đủ nguồn.
