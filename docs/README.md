# Tài liệu kỹ thuật — điểm bắt đầu

**Phạm vi hiện hành: Intermediate V2**, [spec đầy đủ](INTERMEDIATE_SPEC_V2.md) và [PROJECT_SCOPE](PROJECT_SCOPE.md); [ROADMAP0–7](ROADMAP.md) thay đánh số task/phase lịch sử, [SYSTEM_AUDIT](SYSTEM_AUDIT.md) ghi checkpoint/Git/persistence/UI và kết quả75tests ở audit. Theo yêu cầu bàn giao30/11, main nhận checkpoint hiện tại, Basic giữ tại `backup/basic-before-intermediate` ([ADR0021](adr/0021-main-handoff-checkpoint.md)); R55 có77tests đạt. Master/Future giữ PROJECT_SPEC. Rule-based matching V2 là target chưa implement, scope ADR0010 được cập nhật qua ADR0019. Không deploy hoặc remote mutation khi chưa qua cổng V2.

Cập nhật: 30/11/2026, Asia/Ho_Chi_Minh. Basic SHA `46b4cdc364d4c6ca5a45c35833592233874ee34b` được bảo toàn riêng; main là mốc bàn giao được người dùng duyệt. Các nhánh phase0–3/5–9 lịch sử giữ nguyên; code Intermediate kế thừa Phase9. Rule matching V2 là target chưa triển khai theo [ADR0019](adr/0019-intermediate-v2-reconciliation.md). [Rollout AWS được duyệt](AWS_ROLLOUT_2026-11-30.md) đã UPDATE_COMPLETE,16public canary checks đạt và hai code hashes khớp release; cloud authenticated CV/HR/worker end-to-end chưa nghiệm thu, R54/R55 chỉ local. Xem [tiến độ](PROGRESS.md), [báo cáo Phase9 lịch sử](PHASE_9_REPORT.md), [cloud gaps](CLOUD_READINESS.md). Push main không cấp quyền deploy AWS hoặc nghiệm thu toàn bộ roadmap.

## Single Source of Truth

Một nguồn chủ cho mỗi loại thông tin; tài liệu khác liên kết tới nguồn đó thay vì sao chép chính sách.

| Nội dung | Nguồn chủ |
|---|---|
| Yêu cầu bàn giao Intermediate và frontend22 | [INTERMEDIATE_SPEC_V2.md](INTERMEDIATE_SPEC_V2.md), [PROJECT_SCOPE.md](PROJECT_SCOPE.md) |
| Roadmap Intermediate0–7 / audit | [ROADMAP.md](ROADMAP.md), [SYSTEM_AUDIT.md](SYSTEM_AUDIT.md) |
| Frontend architecture/design/audit/skills | [FRONTEND_ARCHITECTURE.md](FRONTEND_ARCHITECTURE.md), [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [FRONTEND_AUDIT.md](FRONTEND_AUDIT.md) |
| Worklog topics và nguồn bằng chứng | [worklog/EVIDENCE_INDEX.md](worklog/EVIDENCE_INDEX.md), [worklog/LEARNING_RESOURCES.md](worklog/LEARNING_RESOURCES.md) |
| Yêu cầu dài hạn và giới hạn local-only | [PROJECT_SPEC.md](PROJECT_SPEC.md), phụ lục 27 |
| Trạng thái task và bằng chứng | [PROGRESS.md](PROGRESS.md) |
| Phạm vi, thứ tự, acceptance criteria | [ROADMAP.md](ROADMAP.md); [REFACTORING_PLAN.md](REFACTORING_PLAN.md) là lịch sử trước V2 |
| Quyết định và đánh đổi | [adr/README.md](adr/README.md) |
| Hiện trạng, mục đích, giới hạn | [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) |
| Kiến trúc và sơ đồ | [SYSTEM_ARCHITECTURE.md](SYSTEM_ARCHITECTURE.md) |
| Audit tham chiếu và so sánh | [GAP_ANALYSIS.md](GAP_ANALYSIS.md) |
| Entity, persistence, access patterns | [DATA_MODEL.md](DATA_MODEL.md) |
| Contract HTTP, quyền, tương thích | [API_DOCUMENTATION.md](API_DOCUMENTATION.md) |
| CV/JD ingestion | [CV_PARSING_PIPELINE.md](CV_PARSING_PIPELINE.md), [JD_PARSING_PIPELINE.md](JD_PARSING_PIPELINE.md) |
| Phase3 implementation report | [PHASE_3_REPORT.md](PHASE_3_REPORT.md) |
| Phase5 ATS/profile/lifecycle/operator report | [PHASE_5_REPORT.md](PHASE_5_REPORT.md) |
| Durable task/worker/recovery local | [PROCESSING_PIPELINE.md](PROCESSING_PIPELINE.md) |
| Thuật toán, phiên bản, privacy | [MATCHING_ALGORITHM.md](MATCHING_ALGORITHM.md) |
| Dataset và phương pháp đánh giá | [MODEL_EVALUATION.md](MODEL_EVALUATION.md) |
| AWS trong IaC, đề xuất cloud | [AWS_ARCHITECTURE.md](AWS_ARCHITECTURE.md) |
| Danh sách AWS services, gaps và phạm vi rút gọn | [AWS_SERVICE_INVENTORY.md](AWS_SERVICE_INVENTORY.md) |
| Trust boundaries và threat model | [SECURITY_DESIGN.md](SECURITY_DESIGN.md) |
| Chạy kiểm thử, giới hạn bằng chứng | [TESTING_STRATEGY.md](TESTING_STRATEGY.md) |
| Local setup và cổng phê duyệt cloud | [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) |
| Cloud rollout gaps, đề xuất diff và chi phí giả định | [CLOUD_READINESS.md](CLOUD_READINESS.md) |
| Lịch sử thay đổi | [CHANGELOG.md](CHANGELOG.md) |

## Nhãn phải dùng đúng

- **As-Is**: thấy trong code tại baseline hoặc thay đổi đã ghi trong changelog; không tự chứng minh hạ tầng live.
- **To-Be / Planned**: thiết kế mục tiêu, chưa có chức năng sử dụng được.
- **Experimental**: chỉ thử nghiệm có phiên bản; không bật mặc định cho người dùng.
- **VERIFIED**: có kiểm tra cụ thể, phạm vi và nguồn kết quả. Build không chứng minh accuracy, tải cloud hay UI trong trình duyệt.

## Quy trình tiếp tục

Đọc theo `AGENTS.md`. Với mỗi task: kiểm tra trạng thái → xác định contract/invariant → thay đổi nhỏ → kiểm thử → ghi bằng chứng và changelog. Nếu kiến trúc đổi, bổ sung ADR có tác động/migration/rollback. Chưa đủ điều kiện thì ghi rõ blocker, vẫn hoàn thành phần độc lập tại local.

Các tài liệu cũ [DESIGN.md](DESIGN.md), [DEPLOY-AWS.md](DEPLOY-AWS.md), [AWS-ASYNC-REVIEW.md](AWS-ASYNC-REVIEW.md), [PERFORMANCE-500.md](PERFORMANCE-500.md), [measurement/README.md](measurement/README.md) giữ vai trò hướng dẫn hoặc bằng chứng lịch sử. Chúng không cấp quyền deploy và không thay thế trạng thái hiện tại trong PROGRESS.
