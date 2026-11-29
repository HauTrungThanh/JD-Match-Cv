# Tiến độ — nguồn chủ

Cập nhật 29/11/2026, Asia/Ho_Chi_Minh. Phát triển/kiểm thử local, push từng phase sau nghiệm thu theo ADR0005. Chưa gọi AWS hoặc deploy. Nhánh đang làm: `phase-1-business-rules`, base `phase-0-system-audit@f4aa64c029def8251abdafee01ec60c7d3411a89`.

Phase 0 đã push và xác minh remote ref trùng `f4aa64c029def8251abdafee01ec60c7d3411a89`; main vẫn `46b4cdc364d4c6ca5a45c35833592233874ee34b`. Phase 1 đã đủ F01–F03 và kiểm chứng local, sẵn sàng commit/push; trạng thái remote chỉ được xác nhận sau khi push thành công.

## Trạng thái task

| Task | Trạng thái | Bằng chứng / giới hạn |
|---|---|---|
| P00 | VERIFIED + PUSHED | Nhánh phase-0-system-audit, commit f4aa64c; source snapshot12 test/build pass, docs-only commit; runtime reference/cloud không kiểm thử |
| F01 | VERIFIED (local) | 17 test pass/0 fail, types/build pass, gói local đủ import và khớp source; xem logs bên dưới |
| F02 | VERIFIED (local) |20 tests pass; [F02 log](verification/2026-11-29-f02-test.txt); types/build pass; cutoff/upload race, cleanup, recommendations và private projection checked |
| F03 | VERIFIED (local) |24 test pass, TypeScript/build pass; private API parity/manual/pending/privacy và package imports verified |
| P10–P80 và các subtask | TODO | Chi tiết dependencies/AC ở REFACTORING_PLAN; không tính tài liệu thiết kế như chức năng |

Không task nào BLOCKED để che phần chưa bắt đầu. Role admin, OCR/DOCX, structured parser, JD drafts, taxonomy, hybrid model, task queue mới chưa triển khai.

## Baseline đã chạy trước thay đổi

- `npm test`: 12 tests passed, 0 failed.
- `npm run build`: passed, có TypeScript check và compression.
- Runtime/generated asset names ở baseline: `index-BbKEPU_i.js`, `index-DnBkogk8.css`.
- Reference pin `e0884cb10df481a6f9dd6bb440e2c9a56a4998de`: đọc code; không chạy test/runtime/deploy.

## Bằng chứng sau thay đổi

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

## Báo cáo phạm vi thay đổi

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

Browser E2E/responsive mới, actual AWS state/IAM/event source delivery/quota, billed duration/memory, Billing/Cost Explorer, 500 hay10k concurrent users, model ground truth/metrics. Lint chưa cấu hình. Chưa deploy thay đổi local. Lỗi dữ liệu legacy status chưa có migration, API từ chối thay vì tự đoán; ATS mới là task P40 riêng.

## Phase tiếp theo

Sau commit/push Phase1, tạo `phase-2-document-management` kế thừa phase-1-business-rules. P10 trước: chốt additive schema/access patterns và dry-run/rollback fixtures; rồi P20 CV versions, P21 structured PDF và P23 JD Draft/confirmation. AWS vẫn cần cost/test/new approval.
