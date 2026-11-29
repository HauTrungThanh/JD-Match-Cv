# Phase 3 — taxonomy và xử lý tài liệu bền vững

Ngày 29/11/2026. Phạm vi chỉ local; base Phase2 `ac300408cf7c19a7c62ebfbcde38945914a27085`. ADR0009. Đây không phải nghiệm thu toàn bộ Master Prompt.

## Hoàn thành

- P24: catalog kỹ năng data-only có version, alias vi/en và ranh giới Unicode. Longest match tránh nhận `Java` trong `JavaScript`; `React Native` không đồng thời thành `React`; từ mơ hồ ngắn như `R`, `Go`, `TS` còn unknown. CV/JD parser v2 lưu canonical IDs, taxonomyVersion và exact evidence; required/preferred tách riêng. Parser v1/data cũ không tự migrate. Catalog chưa có admin edit UI; chưa đánh giá accuracy trên CV/JD thật.
- P25a: durable `ProcessingTask` Pending/Processing/Completed/Failed, hash identity, create transaction, CAS, 45s lease/fencing token, retry 1s/2s, tối đa3 attempts và terminal deadLetter flag. Task projection không lộ raw source/hash/lease/history/result.
- P25b: local API tạo task cùng CV version hoặc JD draft/quota; local worker process poll page có bound; parser thread giới hạn V8 heap/stack và timeout15s. Actual task status API owner/company scoped. Worker chết sau source/output/commit có recovery; stale attempt không finalize. JD parse hoàn tất cùng suggestions+revision trong transaction. Draft chưa Completed không sửa/publish. HR manual save whitelist fields/text ngay, không để suggestions ghi đè.
- React UI hiện trạng Pending/Processing/Completed/Failed, poll khi cần, candidate vẫn xem PDF; JD page khôi phục poll bản nháp đang chờ sau reload, thông báo kết quả và yêu cầu HR kiểm tra trước publish.
- Local `npm.cmd start`/`npm.cmd run demo` mở worker riêng; có `npm.cmd run worker:local -- --data <same-dir>` cho process tách và `--once` để xử lý một page. Không dùng local worker với AWS store.
- Roadmap thêm P41 profile structured fields và P42 job Closed/Expired/Archived để không bỏ sót yêu cầu Master Prompt.

## Bằng chứng

| Kiểm tra | Kết quả |
|---|---|
| `npm.cmd test` | 47 passed, 0 failed; [final log](verification/2026-11-29-phase3-test-final.txt) |
| `npm.cmd run build` | TypeScript, Vite, compression thành công; [build log](verification/2026-11-29-phase3-build-final.txt) |
| Parser/taxonomy fixtures | Alias boundaries, ambiguity, catalog versioning, canonical evidence, VI/EN synthetic PDF |
| Task failure tests | Concurrent claim, stale worker, timeout, transient storage, missing source, retry exhaustion, restart/reconcile, unknown commit, atomic JD updates |
| Default local service | Spawned actual `backend/index.mjs` + worker; registered synthetic candidate, uploaded synthetic PDF and observed Completed |
| Browser manual | Local synthetic account: CV `Pending → Completed`, parsed evidence shown; JD `Pending → Completed → private Draft` reviewed. No console errors noticed. Not automated browser test or accessibility audit. |
| AWS/package | Offline `package:aws` exit0; foundation check confirms28 runtime modules same hash, package imports/policy,154 local Markdown links. No AWS call/deploy/IAM/template modification. |

Logs: [P24 tests](verification/2026-11-29-p24-test-verified.txt), [P24 build](verification/2026-11-29-p24-build.txt), [P25 policy](verification/2026-11-29-p25-policy-test.txt), [P25a tests](verification/2026-11-29-p25a-test-verified.txt), [P25b tests](verification/2026-11-29-p25b-test.txt), [final tests](verification/2026-11-29-phase3-test-final.txt), [final build](verification/2026-11-29-phase3-build-final.txt), [package](verification/2026-11-29-phase3-package-final.txt), [foundation](verification/2026-11-29-phase3-foundation-final.txt).

## Giới hạn và khôi phục

Queue SQLite page scan các task theo primary key; hữu ích cho local và chưa phải cloud scale design. Concurrency mặc định1; worker thread không phải OS sandbox và V8 heap không giới hạn total native/RSS memory. Task row/outcome chưa rõ giữ source/output; chưa có orphan purge hoặc PII retention automation. Failed task chưa có operator retry UI. Existing AWS application-review stream giữ nguyên, không tích hợp general document queue. OCR/DOCX, trained/semantic matching, accuracy ground truth, perf/load test, lint và CI còn thiếu. Không có số liệu cost/AWS trong phase này.

Rollback chỉ đổi code và giữ task/files. Không xóa database, source hoặc output. Nếu dừng worker, Pending tiếp tục nằm trong SQLite; khởi động app/worker cùng data directory để nhận lại. Cloud rollout cần phase/proposal và duyệt mới.

## Files chính

- Runtime: `backend/taxonomy/*`, `backend/processing/*`, `backend/documents/*`, storage/API/local server, parser type declarations.
- UI: profile CV status/details và recruiter draft polling/manual save.
- Tests: skill taxonomy, task policy/worker/API, default local-server process test.
- Docs: ADR0009, processing pipeline, phase report, API/data/parser/roadmap/progress/changelog.
