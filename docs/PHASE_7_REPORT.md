# Phase7 — DOCX CV/JD ingestion local

Ngày29/11/2026. Nhánh `phase-7-docx-ingestion`; base `phase-6-local-quality-and-readiness@f123258352818b2a92794e93a35736e3b9bdfaea`. P22a hoàn tất local. Không merge main hoặc đổi AWS/IAM/template.

## Phạm vi và files

- Mới: `backend/documents/docx.mjs`, `formats.mjs`; tests docx/docx-api và helper synthetic ZIP/DOCX; `frontend/src/shared/document-files.ts`; [ADR0015](adr/0015-bounded-docx-ingestion.md), report/evidence.
- Sửa: ingestion/CV/JD/task/parser thread, API application, profile/operator file response, TypeScript parsed contracts; CV library/candidate submission/HR intake/posting/manual message/operator download labels; package script và package/lockfile; docs index/data/API/pipelines/progress/changelog/ADR.
- Không xóa file, không redesign/CSS/navigation. Thêm runtime `saxes6.0.0` ISC và transitive `xmlchars2.2.0` MIT; license kiểm tra trong npm package đã cài, packaging giữ package licenses. Không copy code từ repo tham chiếu.

## Data, logic và security

SourceType optional trên versions/tasks/draft/application; draft mới có sourceFileKey, legacy sourcePdfKey không backfill. DOCX extractor `docx-text-v1` kết hợp structured parser/taxonomy v2 hiện tại, source evidence exact và warnings. Worker vẫn bounded timeout/lease/retry, XML/ZIP lỗi permanent; không tạo model/scoring mới.

DOCX chỉ Word main body UTF-8: paragraph/table/tab/explicit page break; không render, đọc ảnh/chart/header/footer/embedded hoặc OCR. Page là logical segment, không phải trang Word render. ZIP không giải nén ra disk; chặn traversal, encrypted/split/ZIP64, duplicate/overlap, symlink/macro/ActiveX/embedded, CRC/DTD/entity và bound archive/XML/depth/nodes/text. Đây không phải malware scanner hoặc native memory sandbox.

CV raw/library version đều ứng tuyển được, giữ đúng file riêng cho đơn sau khi library đổi bản. DOCX application luôn manual/unscored, không bị review-worker PDF nhận. PDF cũ giữ scorer/contract cũ. File responses đúng MIME/no-store/nosniff/sandbox, DOCX attachment. Operator vẫn permission+durable audit trước đọc bytes; không nâng quyền HR.

## Kiểm chứng

| Lệnh/phạm vi | Kết quả / nguồn |
|---|---|
| DOCX targeted tests |3/3 đạt; vi/en Unicode/evidence/format warnings, ZIP/XML hostile cases, CV/JD sync+worker, private download/pin/manual review; [log](verification/2026-11-29-phase7-docx-test-verified.txt) |
| Full Node22.23.5 quality gate |63 tests/lint/types/build; [final log](verification/2026-11-29-phase7-check-final.txt); [checkpoint trước sửa wording](verification/2026-11-29-phase7-check.txt) |
| Source guard/package/foundation |[Source guard](verification/2026-11-29-phase7-source-security.txt), [offline package](verification/2026-11-29-phase7-package.txt), [foundation](verification/2026-11-29-phase7-foundation.txt) |
| Production npm audit |0 advisory snapshot; [aggregate](verification/2026-11-29-phase7-npm-audit.json); không thay pentest |
| Manual browser local synthetic |Candidate file chooser upload DOCX→Pending→Completed, fields/unknown/warnings, pin và nộp thành công; HR xem manual/score trống và tạo DOCX Draft→ready. Console error0; width390 và1280 không overflow theo DOM |

Browser dùng isolated `.local/phase7-browser-*`, API127.0.0.1:4181, synthetic DOCX969bytes, không DB người dùng/CV cá nhân. Đầu tiên fixture CV có skills/name/education; khi dùng fixture ấy ở JD intake, title vẫn unknown đúng với nguồn, không tự đoán. Test API riêng dùng JD đúng headings và khẳng định title. Browser không automated E2E/accessibility/all devices/pixel-perfect audit. Hai wording PDF ở warning/manual summary được sửa sau browser; final build kiểm tra lại, không coi là browser rerun toàn suite.

Targeted run đầu2/3 vì test dùng nhầm `/api/me/cv`, [log lỗi giữ nguyên](verification/2026-11-29-phase7-docx-test.txt). Sửa test về endpoint thật `/api/profile/cv`; không thêm route giả hoặc thay runtime để làm test đạt.

## Rollback, chi phí và phần còn lại

Giữ bản gốc/versions/draft/task/parsed JSON. Code trước Phase7 không hỗ trợ DOCX; trước revert cần tắt upload DOCX mới và giữ reader/export tương thích. Không đổi đuôi hoặc xóa file để ép tương thích. Npm package thêm CPU/bytes nhưng chưa đo Lambda. Estimate Phase6 dành scenario PDF/review-worker và các giả định đã ghi, không phải phép đo DOCX hoặc toàn hệ thống mới. Không phát sinh deployment cloud ở phase này; tài nguyên AWS cũ vẫn có thể tính phí.

P22b OCR chưa có runtime/corpus/benchmark, chưa có OCR accuracy/cost claim; P51/P60/P62 còn task riêng. Cloud worker/operator/IAM gates tại [CLOUD_READINESS](CLOUD_READINESS.md). P30–P33/P80 deferred ADR0010.
