# Phase 2 — Quản lý và phân tích tài liệu

Ngày29/11/2026, Asia/Ho_Chi_Minh. Nhánh `phase-2-document-management`, base Phase1 `9cb5ba6da4983c4e9ed3cac714a10e050d9f6239`. Phạm vi local P10/P20/P21/P23 theo roadmap; chưa phải hoàn thành toàn bộ Master Prompt.

## Chức năng và thay đổi kiến trúc

- P10: schemaVersion2, access patterns và transaction có điều kiện cho SQLite/DynamoDB; legacy planner deterministic không ghi dữ liệu khi dry-run, rollback có CAS. Chỉ fixtures tạm được migrate/rollback, không DB người dùng/cloud.
- P20: nhiều CV, đặt mặc định/đổi tên/xem PDF/thêm phiên bản/lịch sử/xóa khỏi thư viện. API xác minh candidate owner và quan hệ cv/version. CV đã nộp được copy riêng và pin cvVersionId; sửa/xóa CV không đổi PDF của đơn. Upload trực tiếp cũ vẫn giữ immutable application PDF, chưa tự đưa vào thư viện.
- P21: unpdf được tái sử dụng trong bounded extractor; section parser vi/en có phiên bản, nguồn trang/offset/quote, warnings và null unknown. Structured JSON ở private file store, metadata ở records; không ghi raw text/PII vào log hoặc public API. Lỗi parsing giữ PDF gốc/manual state. UI dùng trạng thái thật từ API.
- P23: text/PDF JD thành Draft riêng tenant; lưu/mở/chỉnh theo revision, đối chiếu source rồi confirmed publish. Transaction tạo job và đóng Draft cùng lúc; replay trả cùng job, stale/concurrent edit không tạo tin nửa chừng. Ngày đăng do server tạo và giữ nguyên khi chỉnh rubric. Manual publish cũng cần xác nhận.

Giữ React/TS/CSS tokens/navigation, hai adapters và GSI có sẵn. Không thêm dependency/table/GSI/IAM hoặc thay template. `backend/api.mjs` vẫn giữ auth/job/application routing; document services đã tách thành module thực, không interface rỗng.

## Data/API/security

Chi tiết nguồn chủ: [DATA_MODEL](DATA_MODEL.md), [API_DOCUMENTATION](API_DOCUMENTATION.md), [ADR0008](adr/0008-versioned-private-documents.md), [CV pipeline](CV_PARSING_PIPELINE.md), [JD pipeline](JD_PARSING_PIPELINE.md).

CVVersion source bất biến; mutable CV head/profile dùng revision/CAS. Inline JSON<=240KiB, CV3MiB/40pages/120000chars, parsed CV JSON<=1.5MiB, image decode16MP. Tối đa20 CV lifetime và20 versions/CV,100 JD sources/company; chưa có purge tự động. Tombstone giữ versions riêng tư, không hứa hard delete dữ liệu cá nhân. Khi transaction outcome chưa rõ, giữ files để tránh xóa file có thể vừa được commit; orphan reconciliation còn planned. Proven conflicts/file failures có cleanup và tests.

API mới `/api/cvs/*`, `/api/admin/job-drafts/*`; no-store private PDF/JSON. Manual POST jobs bắt buộc confirmed:true là thay đổi validation, frontend đã cập nhật. Public Job/Application vẫn allowlist, không lộ rubric, source keys hoặc parsed contact. GET không migration/backfill legacy. Không có kết luận pentest toàn hệ thống.

## UI và kiểm tra trình duyệt

Thư viện CV ở hồ sơ cá nhân; tên/mặc định/phiên bản và nội dung phân tích rõ ràng, chọn CV ngay thẻ ứng tuyển. HR có intake JD và bản nháp đã lưu trên biểu mẫu đăng tin; source/warnings thu gọn theo nhu cầu. Bảng màu/font/layout kế thừa [UI plan](verification/2026-11-29-phase2-ui-plan.md).

Manual in-app-browser, origin `http://127.0.0.1:4192`, dữ liệu synthetic riêng trong ignored `.local/phase-2-browser-data`:

1. Candidate demo → Hồ sơ: đổi CV sang tên dài, thấy thông báo lưu, mở lịch sử và dữ liệu phân tích với unknown/warnings đúng.
2. Candidate → Job Detail: CV mặc định được chọn, bấm Nộp CV → đơn đã nộp hiển thị tên file và trạng thái Đã nộp.
3. HR demo → Đăng tin: nhập text JD tiếng Việt, nhận fields tự điền; lưu bản nháp incomplete thành revision2, chưa public.
4. Bổ sung work mode/type và rubric, tích xác nhận → publish thành công, HR thấy tin mới, public list/detail hiển thị đúng nội dung.
5. Screenshot quan sát desktop mặc định, tablet768×1024, mobile390×844. Profile và JD form/card nội dung dài không thấy tràn ngang. DOM clientWidth=scrollWidth ở các màn mobile đã đo (375 hoặc390 tùy scrollbar). Viewport override được reset. Browser console error list rỗng tại lần đọc cuối.

Đây là manual checks qua UI, không tự gọi là automated E2E/accessibility audit hoặc mọi thiết bị đều đạt. Không lưu screenshot thành artifact repo; bằng chứng trình duyệt nằm trong tool history của phiên, các bước trên tái lập được. API/unit tests độc lập lưu logs trong repo.

## Kiểm thử và bằng chứng

| Kiểm tra | Nguồn / phạm vi |
|---|---|
| P10 suite26 + build | [tests](verification/2026-11-29-p10-test.txt), [build](verification/2026-11-29-p10-build.txt) |
| P20 suite28 + build/package | [verified tests](verification/2026-11-29-p20-test-verified.txt), [build](verification/2026-11-29-p20-build.txt), [package check](verification/2026-11-29-p20-foundation.txt) |
| P21 suite32 + build | [tests](verification/2026-11-29-p21-test.txt), [build](verification/2026-11-29-p21-build.txt) |
| P23 suite34 + build | [tests](verification/2026-11-29-p23-test.txt), [build](verification/2026-11-29-p23-build.txt) |
| Final regression36 | [test log](verification/2026-11-29-phase2-test.txt) |

Final [build/typecheck](verification/2026-11-29-phase2-build.txt) và [package offline](verification/2026-11-29-phase2-package.txt) exit0; [foundation check](verification/2026-11-29-phase2-foundation.txt) xác minh24 runtime modules cùng hash, packaged API import, shared policy và122 local links. Bộ tests dùng SQLite/files tạm và PDF tổng hợp; kiểm tra atomicity/rollback/ownership/CAS/concurrency, private projection, Vietnamese Unicode PDF thực (ToUnicode), empty/limits/parser unknown, failure cleanup/uncertain outcomes. Lỗi DELETE405 phát hiện ở vòng P20 đầu đã sửa; log lỗi được giữ. Lỗi PDF cleanup gọi sai API destroy phát hiện khi thêm P21 và sửa dùng loadingTask.destroy; regression final đạt. Không có lint script/CI, không báo lint pass.

## File inventory

- Tạo: `backend/documents/{contracts,cvs,pdf,structured,ingestion,job-drafts}.mjs`, `structured.d.mts`; `backend/storage/transactions.mjs`.
- Tạo tests: `document-contracts`, `cv-library`, `document-failures`, `structured-parser`, `job-drafts`; helper `unicode-pdf.mjs`.
- Tạo UI: `CvLibrary.tsx`, `ParsedCvDetails.tsx`, `JobDraftIntake.tsx`.
- Sửa runtime: `api.mjs`, `profile.mjs`, `companies.mjs`, `matching/score.mjs`, hai storage adapters; `CandidateWorkspace`, `ProfilePage`, `PostJobForm`, clients/types/CSS; `scripts/package-aws.mjs`.
- Sửa existing tests: `api`, `job-publication`, `job-eligibility-api` cho explicit publication confirmation; giữ regression assertions.
- Docs: README/map, current overview/architecture/data/API/pipelines/security/tests/progress/changelog, ADR0008 và logs/report.
- Không xóa file source. Không đưa synthetic DB/private PDF, artifacts `.aws-build` hay credentials vào Git.

## Giới hạn, rollback và phase tiếp

Heuristic parser không xác minh CV hoặc tự suy ra năng lực; không có human-labelled precision/recall benchmark. Chưa DOCX/OCR, aliases taxonomy, durable ProcessingTask, hybrid matching/evaluation, ATS history/Administrator/notifications/messaging hoặc persisted Closed/Archived jobs. Local ingestion còn trong HTTP; CPU hard timeout/process isolation và orphan reconciling chưa có. Những phần này không được tính hoàn thành bằng tài liệu.

Rollback code cần giữ version/draft rows/files và profile legacy resume pointer. Migration fixture có inverse CAS; không chạy inverse nếu dữ liệu đã thay đổi. Không xóa DB/objects để rollback. Phase3 làm taxonomy và durable task/recovery local, rồi Phase4 mới baseline hybrid/report/recommendation cache/eval. Cần bổ sung task rõ cho phần job lifecycle/profile fields còn thiếu trước nghiệm thu toàn dự án.

## AWS và chi phí

Chỉ local: không AWS calls/deploy/seed/backfill, không tạo usage cloud mới từ phép thử này; tài nguyên AWS có sẵn vẫn có thể tính phí. Chưa có cost estimate USD/billing mới. Nếu rollout sau này, nhiều versions/private JSON và transactions sẽ tăng S3/DynamoDB usage, parser tăng compute; phải lập usage/region pricing/test/rollback rồi xin duyệt mới. Git push không cấp quyền deploy.
