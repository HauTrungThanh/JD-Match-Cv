# Architecture Decision Records

Không sửa lịch sử quyết định để che migration. Quyết định thay thế cần ADR mới trỏ ADR cũ. Accepted nghĩa đã thống nhất hướng/giới hạn, không đồng nghĩa mọi chức năng đã code.

| ADR | Trạng thái | Phạm vi |
|---|---|---|
| [0001-local-only-and-context.md](0001-local-only-and-context.md) | Accepted | Local-only, tài liệu chủ, evidence |
| [0002-incremental-modular-monolith.md](0002-incremental-modular-monolith.md) | Accepted | Giữ stack, tách module theo task |
| [0003-shared-application-workflow.md](0003-shared-application-workflow.md) | Accepted | Bảo toàn ATS bốn bước, shared policy |
| [0004-versioned-matching-and-ingestion.md](0004-versioned-matching-and-ingestion.md) | Proposed | Structured parsing và baseline có kiểm chứng |
| [0005-phase-branches-and-publishing.md](0005-phase-branches-and-publishing.md) | Accepted | Một phase một nhánh; hoàn thành/test rồi push; không tự deploy/merge |
| [0006-job-application-eligibility.md](0006-job-application-eligibility.md) | Accepted | Deadline VN dùng chung, legacy/invalid policy, API/UI/recommendation |
| [0007-server-rubric-assessment.md](0007-server-rubric-assessment.md) | Accepted | Backend weighted evidence assessment, HR-only projection, unknown/null |
| [0008-versioned-private-documents.md](0008-versioned-private-documents.md) | Accepted (local) | Additive schema, conditional transactions, immutable CV và private JD Draft |
| [0009-taxonomy-and-local-processing.md](0009-taxonomy-and-local-processing.md) | Accepted (local) | Versioned aliases, durable tasks/outbox, leases/retry và isolated parser |
| [0010-no-automated-fit-ranking.md](0010-no-automated-fit-ranking.md) | Superseded về phạm vi bởi ADR0019 | V2 yêu cầu rule matching; engine mới chưa triển khai. Giữ privacy/evidence/unknown và quyết định do HR |
| [0011-append-only-application-history.md](0011-append-only-application-history.md) | Accepted (local) | Status history inline, scoped HR projection, CAS append, safe legacy plan |
| [0012-professional-profile-and-job-lifecycle.md](0012-professional-profile-and-job-lifecycle.md) | Accepted (local) | Private candidate fields, CAS job lifecycle, submission snapshot/transaction |
| [0013-administrator-operations-audit.md](0013-administrator-operations-audit.md) | Accepted (local) | Separate operator role, bounded/redacted pages, explicit CV permission and audit gate |
| [0014-local-quality-and-cloud-readiness.md](0014-local-quality-and-cloud-readiness.md) | Accepted (local) | Lint/types/security/CI non-deploy; cloud proposal và rollout gate |
| [0015-bounded-docx-ingestion.md](0015-bounded-docx-ingestion.md) | Accepted (local) | Bounded ZIP/XML, CV/JD DOCX, private files và manual-only DOCX submission |
| [0016-private-application-communication.md](0016-private-application-communication.md) | Accepted (local) | Atomic in-app status inbox/settings; scoped bounded message chunks, dedupe và receipts |
| [0017-bounded-local-job-cursors.md](0017-bounded-local-job-cursors.md) | Accepted (local), cloud Proposed | Ordered SQLite keyset cursor/facets, bounded evaluation, UI paging và AWS index gate |
| [0018-delivery-scope-and-aws-service-inventory.md](0018-delivery-scope-and-aws-service-inventory.md) | Accepted phạm vi, cloud Proposed | NLP dự kiến, AWS gọn, phân biệt cấu hình/ghi nhận cũ/live và roadmap tổng thể0–7 |
| [0019-intermediate-v2-reconciliation.md](0019-intermediate-v2-reconciliation.md) | Accepted audit/scope, major changes Proposed | Main là Basic backup, V2 thay phạm vi deferred rule matching, DB decision, checkpoint và stability fixes; cloud/migration vẫn gate |
| [0020-numbered-pages-and-profile-views.md](0020-numbered-pages-and-profile-views.md) | Accepted local | Tổng trang SQLite và hồ sơ mặc định xem, HR read-only theo đơn; không migration hoặc cloud rollout |
| [0021-main-handoff-checkpoint.md](0021-main-handoff-checkpoint.md) | Accepted theo yêu cầu người dùng | Main nhận checkpoint bàn giao; Basic giữ backup riêng, không force push hoặc deploy AWS |

ADR mới gồm: bối cảnh, lựa chọn, phương án khác, tác động dữ liệu/API/security/cost, migration/rollback và bằng chứng nghiệm thu.
