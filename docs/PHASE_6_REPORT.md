# Phase6 — Quality gate và cloud readiness local

Ngày29/11/2026. Nhánh `phase-6-local-quality-and-readiness`, base Phase5 `ff6e8247b7e12bf69d76e1d16b69df22d06d7aae`. Không merge main/deploy/AWS account calls. P61a/P61b/P70a hoàn tất phạm vi local; P70b chờ duyệt mới.

## Thay đổi

- DevOps: ESLint10 với Node/browser/TS scopes, scripts lint/types/check/security. Không reformat cả source. Bỏ hai imports type không dùng, đổi binding roles bỏ qua có chủ ý.
- CI: workflow nhánh phase/PR, runtime Node22.23.5, lockfile, read-only repository permission,15 phút, cancel stale runs; lint/types/test/build/scan/audit/package/foundation. Không credentials/OIDC/deploy. Chưa khẳng định remote workflow chạy thành công.
- Security: guard narrow patterns/private paths không in secret values, tests synthetic; npm audit toàn dependency snapshot0 advisory. Không phải pentest/full secret scanner.
- Measurement: runner cloud vẫn gated; sửa publish `confirmed:true`, payload shared và API rehearsal local/PDF128KiB. Không dùng rehearsal để báo Lambda performance.
- [Cloud proposal](CLOUD_READINESS.md): IAM ConditionCheckItem table-scoped diff; nêu document worker/operator chưa cloud-ready, local-vs-cloud divergence, rollback và cleanup. Giá từ public regional offers với SKU/hash, estimator có test/công thức/inputs/exclusions. Không claim cost savings, usage AWS hoặc Billing.

## Files

Mới: `eslint.config.mjs`, `.github/workflows/local-quality.yml`, `scripts/check-source-security.mjs`, `scripts/measurement/scenario.mjs`, `scripts/measurement/readiness-estimate.mjs`; ba tests source-security/measurement-scenario/readiness-estimate; report/proposal/ADR0014 và verification files.

Sửa: `package.json`, lockfile, `backend/demo-jobs.mjs`, `frontend/src/shared/api.ts`, measurement run/prices scripts, AGENTS và docs index/progress/roadmap/testing/changelog/ADR index. Không xóa file; không sửa data model/API sản phẩm/UI layout. Dependencies mới chỉ dev, production package prune chúng.

## Kết quả đã chạy

| Kiểm tra | Kết quả / bằng chứng |
|---|---|
| `npm.cmd run check` | Lint0 warnings, type check, **60 test pass/0 fail**, production build/compression; [log](verification/2026-11-29-phase6-check.txt) |
| Portable Node22.23.5 | Cùng quality gate đạt60/60; [log](verification/2026-11-29-phase6-node22-check.txt), [runtime/SHA256](verification/2026-11-29-phase6-node22.json). Node26 host cũng đạt; CI pin22.23.5 |
| `npm.cmd audit --json` | Tất cả dependency production+dev0 advisory; [aggregate](verification/2026-11-29-phase6-npm-audit.json), full raw ignored `.local/readiness/npm-audit-all.json` |
| Offline `package:aws` | [Log](verification/2026-11-29-phase6-package.txt); tạo artifact local, không deploy |
| Foundation/hash/import/docs | [Log](verification/2026-11-29-phase6-foundation.txt); kiểm tra runtime source/artifact và local links |
| `check:security` | [Log](verification/2026-11-29-phase6-source-security.txt); high-confidence signature/path only |
| Công thức chi phí | [JSON](verification/2026-11-29-readiness-estimate.json) và estimator test; assumptions, không phải đo thực tế |

Các lệnh/test dùng synthetic và temporary local stores. Phase này không đổi frontend view nên không chạy lại browser riêng; UI Phase5 có report/evidence cũ. Không AWS/SAM validation/IAM simulation/cloud latency/Billing/model accuracy/500–10k concurrent test. Remote CI chỉ ghi verified khi có run evidence.

Foundation chạy lần đầu lỗi vì report đã link tới file log chưa tạo; [checkpoint](verification/2026-11-29-phase6-foundation-checkpoint.txt) giữ nguyên. Tạo output files trước rồi chạy lại đạt32 modules/198 links; không thay runtime/test để che lỗi. Source guard cuối kiểm tra256 text files, findings0.

## Rủi ro, rollback và tiếp theo

CI có thể phát hiện khác biệt Linux hoặc advisory mới sau push; không che findings hoặc bỏ bước để đổi kết quả. Cài dev deps thay lockfile và tăng kích thước local toolchain; không thêm chúng vào runtime package. Rollback bằng inverse reviewed commit/config/script, không xóa database hoặc secrets.

P22a/P22b, P51, P60/P62 chưa hoàn tất, tiếp tục từng phase riêng; P30–P33/P80 deferred theo ADR0010, không ghi hoàn thành. Cloud cần proposal được duyệt, SAM/package/IAM tests và integration còn thiếu trước rollout. Tài nguyên AWS đã tồn tại có thể vẫn tính phí dù công việc này chỉ local.
