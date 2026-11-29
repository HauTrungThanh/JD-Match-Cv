# Roadmap Intermediate V2 — Phase 0 đến 7

Nguồn phạm vi: [PROJECT_SCOPE](PROJECT_SCOPE.md). Tài liệu [REFACTORING_PLAN](REFACTORING_PLAN.md) và các nhánh phase0–10 cũ là lịch sử trước V2, không dùng để đánh số phase hiện tại. Mỗi phase chia task, nghiệm thu từng task; không thêm Phase8/9/10. Đã có chức năng tốt thì KEEP.

| Phase | Task nhỏ / phụ thuộc | Acceptance criteria | Trạng thái audit30/11 |
|---|---|---|---|
| **0 — Audit & Reconciliation** | A00 backup/Git; A01 source/API/DB/AWS/frontend; A02 stability fixes; A03 evidence | main SHA xác minh; checkpoint bundle/docs; matrix Basic/Current/targets; persistence separate processes; baseline+final check; nguồn và giới hạn báo cáo rõ | VERIFIED local; cloud live chưa audit; commit/push trạng thái tại PROGRESS |
| **1 — Scope & Architecture** | S10 P0/P1/P2; S11 DB decision; S12 contracts/ATS proposal; sau A00–03 | Basic/main bất biến, Master future; một cloud DB; các thay đổi schema/7status/algorithm có proposal và migration/rollback được duyệt | Scope/audit proposal có; chưa duyệt kiến trúc lớn/migration |
| **2 — Data & Backend** | D20 typed JD/public fields; D21 matching run contract; D22 admin moderation; sau S12 | Validation/CAS/owner/idempotency; primary access patterns; current API tương thích; negative tests; backup/rollback trước migration | TODO; tận dụng profile/CV/ATS modules đang có |
| **3 — Document Processing** | C30 parser/library acceptance; C31 incomplete/scan UX; sau D20 | PDF/DOCX synthetic; immutable version; unknown/evidence; scan cảnh báo manual; bounded retry/restart; UI states | Phần lớn có legacy evidence; cần chốt acceptanceV2, không làm OCR |
| **4 — Rule Matching** | M40 alias+skills; M41 experience/unknown; M42 config/results; M43 report/rank/opt-in; sau D20,D21,C30 | Các component thực tế, reproducible fixtures, weights/version, unknown=null, không lộ private rubric; ranking đúng scope, recommendation off=no work; không training | PROPOSED;50/25/15/10 chưa nghiệm thu, không ép vào UI |
| **5 — Recruitment/UI** | R50 rút đơn/ATS nếu duyệt; R51 operator actions; R52 shared/state/responsive; sau D22,M43 | Backend auth+transition/history; frontend dùng API thật; public dates/badge giữ; E2E chính; screenshot/keyboard/mobile; CSS tokens thống nhất | Có nhiều luồng local; admin/withdrawal/7status thiếu |
| **6 — AWS** | W60 read-only inventory sau duyệt; W61 change set/cost; W62 bounded rollout; sau local gates | SAM/IAM/index/worker migration và rollback; không thêm service vô nhu cầu; đo usage khác estimated/Billing; approval trước mọi cloud mutation | AWAITING approval; chỉ IaC/historical report trong Phase0 |
| **7 — Finalization** | F70 integration/E2E; F71 demo/docs/Git; F72 worklog | Regression và role flows, live verification nếu deploy được duyệt; README đúng code; evidence index/12topics trung thực; main backup nguyên | TODO; docs/evidence framework khởi tạo từ Phase0 |

## Task Phase0 và bằng chứng

- A00: main remote và local `46b4cdc`, base current `287ba94`; bundle +9doc hashes tại ignored `.local/checkpoints/intermediate-v2-before-audit/`; không đổi main/remote.
- A01: [SYSTEM_AUDIT](SYSTEM_AUDIT.md), [FRONTEND_AUDIT](FRONTEND_AUDIT.md), [AWS_SERVICE_INVENTORY](AWS_SERVICE_INVENTORY.md), [DATA_MODEL](DATA_MODEL.md), [ADR0019](adr/0019-intermediate-v2-reconciliation.md).
- A02: JSON request timeout35s gồm body, giữ cancellation, không retry ghi; CI filter `intermediate/**`, README/DESIGN paths; sửa header HR mobile bị cắt nút với ảnh/DOM4viewport;5 targeted tests và final75tests.
- A03: restart proof trong `verification/2026-11-30-intermediate-v2-persistence.json`, browser observations/screenshots; [worklog/EVIDENCE_INDEX](worklog/EVIDENCE_INDEX.md).

Không gom phần còn thiếu của Phase1–7 vào lời tuyên bố hoàn thành Phase0. Chưa gọi AWS live không cản audit local, nhưng bắt buộc ghi NOT VERIFIED và gateW60.
