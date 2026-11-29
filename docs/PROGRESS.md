# Tiến độ — nguồn chủ

Cập nhật 29/11/2026, Asia/Ho_Chi_Minh. Phát triển/kiểm thử local, push từng phase sau nghiệm thu theo ADR0005. Chưa gọi AWS hoặc deploy. Nhánh đang làm: `phase-3-processing-foundation`, base `phase-2-document-management@ac300408cf7c19a7c62ebfbcde38945914a27085`.

Phase 0 đã push và xác minh remote ref trùng `f4aa64c029def8251abdafee01ec60c7d3411a89`. Phase 1 đã push và xác minh remote ref trùng `9cb5ba6da4983c4e9ed3cac714a10e050d9f6239`. Phase2 đã push và xác minh remote ref `ac300408cf7c19a7c62ebfbcde38945914a27085`. Main vẫn `46b4cdc364d4c6ca5a45c35833592233874ee34b`, chưa merge.

## Trạng thái task

| Task | Trạng thái | Bằng chứng / giới hạn |
|---|---|---|
| P00 | VERIFIED + PUSHED | Nhánh phase-0-system-audit, commit f4aa64c; source snapshot12 test/build pass, docs-only commit; runtime reference/cloud không kiểm thử |
| F01 | VERIFIED (local) | 17 test pass/0 fail, types/build pass, gói local đủ import và khớp source; xem logs bên dưới |
| F02 | VERIFIED (local) |20 tests pass; [F02 log](verification/2026-11-29-f02-test.txt); types/build pass; cutoff/upload race, cleanup, recommendations và private projection checked |
| F03 | VERIFIED (local) |24 test pass, TypeScript/build pass; private API parity/manual/pending/privacy và package imports verified |
| P10 | VERIFIED (local) |26 test pass, types/build pass; additive legacy planner dry-run/idempotence/rollback, SQLite atomic failure, DynamoDB command contract offline; ADR0008 |
| P20 | VERIFIED (local) |28 tests ở milestone; final36 tests; library CRUD/default/immutable versions, owner denial, stale/concurrent CAS/file cleanup và submitted PDF pin. Manual browser candidate flow đạt, xem PHASE_2_REPORT |
| P21 | VERIFIED (local) |32 test pass/types/build pass; structured vi/en fixtures, real synthetic Vietnamese Unicode PDF extraction, page bound, private parsed projection; heuristic chưa có accuracy benchmark |
| P23 | VERIFIED (local) |34 tests + build; source text/PDF/private Draft/CAS/confirmation/replay, publish transaction racing edit, manual browser checked |
| P24 | VERIFIED (local) |38 tests + types/build; catalog aliases/boundary/ambiguous/exact evidence/catalog extension; logs p24-test-verified và p24-build. Không reparse dữ liệu cũ |
| P25a | VERIFIED (local) |40-test milestone: dedupe/CAS lease/fencing/backoff/terminal limits/atomic completion; [policy log](verification/2026-11-29-p25-policy-test.txt) |
| P25b | VERIFIED (local) |Final47 tests + browser: CV/JD producer, pending private API, worker thread timeout, restart after crash, stale outputs, DB conflict cleanup, commit-response loss, atomic JD suggestions; see Phase3 report/log |
| P30a–P80 and subtasks | TODO | Dependencies/AC in REFACTORING_PLAN; design documents alone do not count as implementation |

Không task nào BLOCKED để che phần chưa bắt đầu. Structured parser/CV versions/JD drafts/taxonomy/durable document queue đã có local; Administrator, OCR/DOCX, hybrid matching, ATS history, notifications/messages và job lifecycle chưa hoàn thành.

## Nghiệm thu Phase2

P10/P20/P21/P23 hoàn thành phạm vi local. [Báo cáo đầy đủ](PHASE_2_REPORT.md) ghi files/data/API/UI/security, manual browser, giới hạn/rollback và phase tiếp. Final [suite36 test pass/0 fail](verification/2026-11-29-phase2-test.txt), [types/build pass](verification/2026-11-29-phase2-build.txt), [offline package exit0](verification/2026-11-29-phase2-package.txt), [24 runtime modules khớp hash/import pass và122 links hợp lệ](verification/2026-11-29-phase2-foundation.txt) cùng snapshot runtime. Chưa deploy/AWS/IAM/backfill; phase này không chứa lint mới hoặc model accuracy benchmark.

## Nghiệm thu Phase3

P24/P25a/P25b hoàn thành phạm vi local. [Báo cáo đầy đủ](PHASE_3_REPORT.md) và [pipeline](PROCESSING_PIPELINE.md). Final [suite47](verification/2026-11-29-phase3-test-final.txt), [TypeScript/build](verification/2026-11-29-phase3-build-final.txt), [offline package](verification/2026-11-29-phase3-package-final.txt), [28 runtime modules/hash/API import/policy/154 links](verification/2026-11-29-phase3-foundation-final.txt) thành công. Worker default local server hoàn tất synthetic CV; browser kiểm tra state CV/JD. Không automated browser E2E/accessibility audit. Không AWS calls/deploy/IAM/template/seed/backfill. Không đo chi phí hay accuracy corpus. Phase3 nghiệm thu local; nhánh riêng, chưa merge main.

## Baseline đã chạy trước thay đổi

- `npm test`: 12 tests passed, 0 failed.
- `npm run build`: passed, có TypeScript check và compression.
- Runtime/generated asset names ở baseline: `index-BbKEPU_i.js`, `index-DnBkogk8.css`.
- Reference pin `e0884cb10df481a6f9dd6bb440e2c9a56a4998de`: đọc code; không chạy test/runtime/deploy.

## Bằng chứng Phase1 (lịch sử)

Kết quả cuối Phase1: [24 test pass](verification/2026-11-29-phase1-test.txt), [build/typecheck pass](verification/2026-11-29-phase1-build-verified.txt), [package offline exit0](verification/2026-11-29-phase1-package.txt),17 runtime modules trùng source và import API/shared policy pass. Build ban đầu phát hiện nullable criteriaVersion type collision; đã sửa, giữ [log lỗi ban đầu](verification/2026-11-29-phase1-build.txt) để truy vết. Không có lint/browser E2E/AWS test trong phase này.

| Kiểm tra | Kết quả thực tế | Nguồn |
|---|---|---|
| `npm.cmd test` | 17 passed, 0 failed/skipped; 16 transitions và concurrent status CAS có assert | [test log](verification/2026-11-29-f01-test.txt) |
| `npm.cmd run build` | Exit 0; `tsc --noEmit`, Vite và Brotli/gzip pass | [build log](verification/2026-11-29-f01-build.txt) |
| `npm.cmd run package:aws` với npm offline/audit=false | Exit 0, chỉ tạo `.aws-build` tại local; không gọi AWS | [package log](verification/2026-11-29-f01-package.txt) |
| Kiểm tra artifact | 15 runtime modules trùng SHA-256 với source; packaged API import và shared policy pass | [kết quả JSON](verification/2026-11-29-f01-package-and-docs.json) |
| Kiểm tra docs | Spec gốc giữ nguyên khi chuẩn hóa CRLF/LF, 18 tài liệu chủ đủ; lần kiểm tra link đầu có kết quả80 | Cùng JSON trên; kiểm tra spec qua PowerShell StartsWith |
| `node scripts/check-local-foundation.mjs` | Pass; script lưu trong repo để chạy lại checks package/docs, không gọi AWS | [log lần kiểm tra cuối](verification/2026-11-29-f01-foundation-check.txt) |
| `git diff --check` | Exit 0 tại lần rà soát sau build | Chưa phải lint hoặc security scan |

Test integration dùng dữ liệu giả và temporary SQLite/files, dọn sau khi chạy. Barrier cho hai request đọc cùng trạng thái chứng minh một write thắng, write cũ409 và candidate nhìn đúng winner. Không phải phép thử tải AWS hoặc browser UI.

## Báo cáo Phase0/1 (lịch sử)

- Mục tiêu P00: bảo toàn context/kiến trúc và xác định gaps trước refactor. Mục tiêu F01: loại policy workflow trùng, giữ nghiệp vụ đang dùng.
- File runtime mới: `shared/application-workflow.mjs`, `.d.mts`; test mới `backend/tests/application-workflow.test.mjs`; script kiểm chứng chỉ đọc `scripts/check-local-foundation.mjs`.
- File sửa: `backend/api.mjs`, `backend/tests/api.test.mjs`, `frontend/src/shared/model.ts`, `frontend/src/shared/ApplicationStatusStepper.tsx`, `scripts/package-aws.mjs`, `README.md`.
- Tài liệu nền đã thuộc Phase 0: `AGENTS.md`; 18 tài liệu chủ và ADR index +5 quyết định. Phase 1 cập nhật contracts, tiến độ, changelog và thêm logs kiểm chứng cho từng task.
- Không xóa file source. Không thêm dependency. Không sửa template AWS, migration hoặc storage schema/key/index. API thêm public applicationAvailability và HR-only assessment, giữ URL/fields cũ.
- Business logic: dùng một danh sách trạng thái bất biến và hàm transition cho API/UI; giữ skip-forward/same-state; thêm fail-closed409 nếu trạng thái đang lưu không hỗ trợ. Ownership và CAS vẫn ở server.
- UI: stepper lấy policy dùng chung; CSS/layout/navigation không đổi. Chưa có kiểm thử browser mới.
- Security: trạng thái lạ không bị ghi đè âm thầm; negative ownership/role tests bổ sung. Không có kết luận đã pentest toàn hệ thống.
- Chi phí: chỉ chạy local, không tạo usage AWS mới từ công việc này; tài nguyên AWS đã tồn tại vẫn có thể tính phí. Chưa có phép đo Billing mới.

## Những gì chưa kiểm chứng

Automated browser E2E/toàn bộ thiết bị/accessibility, actual AWS state/IAM/event source delivery/quota, billed duration/memory, Billing/Cost Explorer, 500 hay10k concurrent users, model ground truth/metrics. Manual responsive samples Phase2 có trong báo cáo. Lint chưa cấu hình. Chưa deploy thay đổi local. Lỗi dữ liệu legacy status chưa có migration, API từ chối thay vì tự đoán; ATS mới là task P40 riêng.

## Phase tiếp theo

Sau khi push Phase3, tạo `phase-4-matching-intelligence` từ nhánh Phase3 đã nghiệm thu. Làm P30 skill/experience/location features và versioned TF-IDF; tiếp P31 private ranking/public report, P32 opt-in recommendation cache và P33 reproducible evaluation. Dùng dữ liệu synthetic/licensed; không tuyên bố accuracy trước khi có labels và protocol. AWS vẫn cần proposal, cost/test và duyệt mới. Không tự merge main.
