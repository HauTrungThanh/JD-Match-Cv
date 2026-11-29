# Tiến độ — nguồn chủ

Cập nhật 29/11/2026, Asia/Ho_Chi_Minh. Chỉ phát triển/kiểm thử local; người dùng đã duyệt push mỗi phase sau nghiệm thu. Không gọi AWS hoặc deploy. Nhánh Phase 0: `phase-0-system-audit`, base `main@46b4cdc364d4c6ca5a45c35833592233874ee34b`.

## Trạng thái theo nhánh

| Phase / task | Trạng thái | Phạm vi |
|---|---|---|
| Phase 0 / P00 | VERIFIED (audit local) | Audit source, spec, gap analysis, roadmap, ADR; runtime reference/cloud chưa kiểm thử |
| Phase 1 / F01–F03 | TODO trên nhánh này | Prototype F01 local được giữ cho nhánh Phase 1, không đưa vào commit Phase 0 |
| Phase 2–6 / P10–P70 | TODO | Xem dependencies và acceptance criteria trong REFACTORING_PLAN |
| P80 | TODO / Nice-to-have | Chỉ nghiên cứu semantic sau benchmark baseline |

## Nghiệm thu Phase 0

- Đặc tả gốc được giữ nguyên khi chuẩn hóa CRLF/LF; có mục27, local-only và quy trình Git mới.
- Có18 tài liệu chủ, gap table8 cột, ADR accepted/proposed, task priority và acceptance criteria.
- Reference pin `e0884cb10df481a6f9dd6bb440e2c9a56a4998de`: đọc source, không chạy/deploy/copy code.
- Kiểm thử baseline trước thay đổi: 12 pass/0 fail; TypeScript/build pass. Snapshot riêng của index Phase 0 được kiểm tra lại trước commit/push, độc lập code Phase 1 còn ở working tree.
- Snapshot Phase 0: `npm.cmd test` đạt12/12,0 lỗi; `npm.cmd run build` đạt TypeScript/Vite/compression. Xem [test log](verification/2026-11-29-phase0-test.txt) và [build log](verification/2026-11-29-phase0-build.txt). Không dùng17 test của prototype F01 để chứng minh source Phase 0.
- `git diff --cached --check` đạt; staged diff không chứa backend/frontend/shared/scripts/infra/package changes. Không có workflow GitHub Actions trong source của nhánh này để tự deploy khi push.

## Phạm vi file

README và AGENTS; 18 tài liệu chủ trong docs/README; ADR index +5 quyết định; bằng chứng Phase 0 trong docs/verification. Không thay runtime, database, API, UI, dependencies hoặc IaC trong commit Phase 0. Tài liệu To-Be không được tính như chức năng đã code.

## Cổng Git và AWS

Mỗi phase một nhánh, không có `codex` trong tên. Đủ AC và tests mới commit/push, không tự merge main. Nếu nhánh sau cần code nhánh trước thì kế thừa và ghi base rõ. AWS luôn cần test, dự toán và duyệt mới riêng. Existing cloud vẫn có thể phát sinh phí dù local không chạy.

## Chưa kiểm chứng / bước tiếp

Chưa lint, browser E2E, actual AWS metrics/Billing hay ML accuracy. Phase1 cần hoàn thành F01/F02/F03 trước push `phase-1-business-rules`: shared workflow, deadline eligibility, backend rubric scoring. Không coi task F01 là toàn bộ phase.
