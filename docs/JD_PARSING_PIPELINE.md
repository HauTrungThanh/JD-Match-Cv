# JD parsing và xác nhận đăng tin — Phase7 local

## Luồng đang triển khai trong source

```mermaid
sequenceDiagram
  participant H as HR
  participant A as API
  participant P as Parser
  participant S as Private store
  H->>A: POST job-drafts (company + text/PDF/DOCX)
  A->>A: Session, recruiter, company membership, bounds
  A->>S: Private source + atomic Draft revision1/ProcessingTask
  A-->>H: Pending Draft (không public, chưa chỉnh/publish)
  P->>S: Worker claim lease / read source
  P->>P: Isolated extract + parse headings vi/en
  P->>S: Private parsed JSON + atomic task Completed/Draft suggestions revision2
  H->>A: PATCH fields + exact revision
  A->>S: CAS Draft revisionN+1
  H->>A: POST publish (revision, confirmed=true)
  A->>A: Validate reviewed job, rubric, deadline Vietnam
  A->>S: Atomic create Published job + seal Draft
  A-->>H: Job, publishedAt do server tạo
```

`backend/documents/job-drafts.mjs` thực thi ownership qua company hiện tại, không tin companyId/ownerId từ client. Source text30..20000chars hoặc PDF3MiB/40pages/120000chars. Parser `jd-sections-v2` nhận diện explicit title/company/location/salary/experience/education/category/seniority/type/workmode/deadline và các mục responsibilities/requirements/preferred/benefits. Fields thiếu=null, warnings/evidence; required/preferred canonical skills riêng cùng taxonomyVersion. Salary/experience không tự suy diễn range khi chỉ có văn bản mơ hồ. Biểu mẫu gợi ý có giới hạn12lines/350chars và warning nguồn dài; HR xem source để bổ sung nội dung. ManualFields do HR nhập được whitelist/lưu ngay, không bị worker ghi đè; chi tiết [processing](PROCESSING_PIPELINE.md). Cloud compatibility giữ sync đến rollout được duyệt.

PDF và parsed JSON lưu private, draft row chỉ metadata/fields/reference. Tối đa100 source JD/công ty (bao gồm published) bằng quota CAS; chưa tự purge. Reader legacy published jobs không đổi. Source company không được tự thay tenant đã chọn. Tiêu chí chấm nội bộ do HR nhập, không được parser tự tạo.

## HTTP/UI

Endpoints recruiter-only `/api/admin/job-drafts`, `/:id`, `/:id/publish`; chi tiết [API_DOCUMENTATION](API_DOCUMENTATION.md). UI **Quản lý tuyển dụng → Đăng tin**: nhập text/PDF, mở bản nháp, đối chiếu source/warnings, sửa/lưu và tích xác nhận. Bản nháp incomplete được lưu, publish incomplete bị server từ chối. Nhập tay cũng có lưu Draft và bắt buộc xác nhận trước publish. POST `/api/admin/jobs` thay contract: `confirmed:true` bắt buộc; frontend/tests đã cập nhật, API cũ thiếu field nhận400.

Confirmed revision được khóa: published job giữ jdVersion/jdDraftId/private parsed reference/confirmedBy/At. Replay cùng revision trả cùng job, không đổi publishedAt. Concurrent edit làm publish CAS thất bại và không để lại job nửa chừng. Không chỉnh draft đã published; rubric chỉnh theo policy khóa ở Phase1 và giữ ngày đăng.

## Bằng chứng và giới hạn

Tests cho text/PDF tiếng Việt, missing confirmation/required fields, company mismatch, candidate/otherHR denial, draft không public, stale/concurrent edits, publish transaction/replay, ngày đăng ổn định và private projection. Manual browser đã chạy text → Draft → save → confirm → public job ở môi trường synthetic local. Kết quả tổng hợp [báo cáo Phase2](PHASE_2_REPORT.md).

Phase7 hỗ trợ DOCX cùng luồng review/confirm: sourceType và sourceFileKey giữ tài liệu, extractor text-only có warnings, ZIP/XML bounds theo [ADR0015](adr/0015-bounded-docx-ingestion.md). Reader draft cũ giữ sourcePdfKey; không backfill thật. Files và JSON private; không tự publish hoặc sinh rubric. Closed/Expired/Archived đã có Phase5. Chưa OCR hay human-reviewed parser accuracy. Durable task queue/worker JD mới chỉ local; existing AWS worker stream chỉ rubric application. Không deploy/IAM/backfill AWS. Rollback cần drain và giữ tasks/document rows/files; ngưng publish endpoint mới thì giữ drafts riêng tư để không mất dữ liệu.
