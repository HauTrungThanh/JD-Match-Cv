# Phạm vi chính thức — Intermediate V2

Cập nhật30/11/2026. Nguồn yêu cầu: [INTERMEDIATE_SPEC_V2](INTERMEDIATE_SPEC_V2.md), gồm cả phần22 Frontend Engineering. [PROJECT_SPEC](PROJECT_SPEC.md) giữ Master dài hạn; khi xung đột phạm vi bàn giao, V2 và yêu cầu trực tiếp mới nhất được ưu tiên. [ADR0019](adr/0019-intermediate-v2-reconciliation.md).

## Ba cấp độ

| Cấp | Nguồn / trạng thái | Quy tắc |
|---|---|---|
| Basic | `backup/basic-before-intermediate@46b4cdc364d4c6ca5a45c35833592233874ee34b`; tách mốc main cũ theo yêu cầu bàn giao30/11/2026 | Giữ nguyên backup; không merge/rebase/reset/seed vào bản này. Main nhận checkpoint hiện tại theo ADR0021; commit Basic không chứng minh toàn bộ cloud đã kiểm thử |
| Intermediate | Nhánh `intermediate/phase-0-reconciliation` kế thừa code local mới nhất `287ba94` và giữ9file tài liệu chưa commit | Nghiệm thu chính; sửa nhỏ sau checkpoint, từng task có AC; cloud/migration cần duyệt |
| Master | PROJECT_SPEC và sơ đồ nghiên cứu cũ | Future Development; không đưa AI/NLP/enterprise vào Definition of Done hiện tại |

## P0 — bắt buộc, chưa đồng nghĩa đã hoàn thành

| Nhóm | Hiện có | Gap nghiệm thu |
|---|---|---|
| Auth/RBAC/ownership | Candidate/recruiter/operator, sessions/reset/HR membership | Moderation tài khoản/tin của admin chưa có; cloud provisioning operator chưa làm |
| Persistence | SQLite local có kiểm tra restart; DynamoDB/S3 adapter có trong code | Chưa nghiệm thu persistence/redeploy bản refactor trên AWS |
| CV/JD | PDF/DOCX, structured evidence, CV versions; JD nhập tay/draft/confirm | Fields required/preferred/min experience/work preference cần typed contract phục vụ engineV2 |
| Matching không training | Keyword rubric private và recommendation legacy | EngineV2, versioned results/report/rank/recommend chưa có. Thiết kế tại MATCHING_ALGORITHM; không gọi legacy là4component50/25/15/10 |
| Recruitment | Public jobs/company, apply/snapshot,4status/history/lifecycle, local communication | Rút đơn/ATS7status cần quyết định migration; admin user/job/account actions cần task riêng |
| Files/security/error | Private files, size/type checks, ownership/CAS; JSON timeout mới | Chưa pentest/all-device; raw operator file download chưa dùng JSON timeout |
| AWS | Có IaC và biên bản triển khai cũ | Rà live, IAM/index/worker rollout, canary/chi phí/approval mới |
| Quality/docs |75 tests/lint/types/build local ở auditV2 | Automated browser E2E, cloud verification và final user acceptance chưa có |

## P1 — sau P0 ổn định

JD document parsing, aliases/taxonomy, durable local tasks/retry, ATS history, notification/messaging đã có thì KEEP; không xóa để giảm danh sách. TF-IDF tùy chọn, không cần để nghiệm thu rule baseline. Queue/worker/alarms/budget/SAM sử dụng khi có tác vụ thực tế. CloudFront là proposal sau đo static; chưa thêm service.

## P2 — Future Development

Model training, semantic embeddings/transformer/fine-tuning, LLM/generativeAI, vector search/DB, Bedrock/SageMaker/OpenSearch, advanced OCR, advanced recommendation/enterprise ATS, microservices/ECS/EKS/multi-region. Không phát triển P2 trong V2 nếu chưa có yêu cầu mới.

## Giới hạn triển khai

- Giữ React/TypeScript/Node/CSS xanh và navigation; style.css là tham chiếu cấu trúc/hiệu ứng, không khôi phục những lỗi màu/font/fixed layout.
- DynamoDB là database nghiệp vụ cloud được đề xuất tiếp tục; SQLite là adapter local phục vụ dev/test, không chạy hai database nghiệp vụ cùng lúc. Chưa phê duyệt migration dữ liệu thật.
- Không tự đổi stored ATS4status sang7status; Đã kết thúc không thể suy ra Hired/Rejected. Không suy diễn kết quả tuyển dụng từ score.
- Không biến thuật toán keyword thành tuyên bố AI Accuracy. Matching phải có unknown/evidence/version, candidate report chỉ dùng JD công khai; weights/rubric nội bộ vẫn private.
- Chỉ local. Không AWS calls/deploy/backfill/load test hoặc đổi IAM trong audit. Thao tác remote làm thay đổi repository, thay kiến trúc lớn, migration, xóa dữ liệu cần xác nhận cụ thể theo V2; đọc SHA main đã thực hiện để xác minh backup.
- Không backdate worklog/commit, không tạo bằng chứng học tập giả. Current Week11 đang diễn ra; week12 chưa tới.

Roadmap0–7: [ROADMAP](ROADMAP.md). Kết quả audit: [SYSTEM_AUDIT](SYSTEM_AUDIT.md). Trạng thái task: [PROGRESS](PROGRESS.md).
