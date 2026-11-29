# JD parsing và xác nhận đăng tin — Phase2 local

## Luồng đang triển khai trong source

```mermaid
sequenceDiagram
  participant H as HR
  participant A as API
  participant P as Parser
  participant S as Private store
  H->>A: POST job-drafts (company + text/PDF)
  A->>A: Session, recruiter, company membership, bounds
  A->>P: Extract + parse headings vi/en
  P-->>A: Suggested fields + evidence/warnings
  A->>S: Private source JSON/PDF + Draft revision1
  A-->>H: Draft (không nằm scope public jobs)
  H->>A: PATCH fields + exact revision
  A->>S: CAS Draft revisionN+1
  H->>A: POST publish (revision, confirmed=true)
  A->>A: Validate reviewed job, rubric, deadline Vietnam
  A->>S: Atomic create Published job + seal Draft
  A-->>H: Job, publishedAt do server tạo
```

`backend/documents/job-drafts.mjs` thực thi ownership qua company hiện tại, không tin companyId/ownerId từ client. Source text30..20000chars hoặc PDF3MiB/40pages/120000chars. Parser `jd-sections-v1` nhận diện explicit title/company/location/salary/experience/education/category/seniority/type/workmode/deadline và các mục responsibilities/requirements/preferred/benefits. Fields thiếu=null, warnings/evidence; skills tokens chưa được taxonomy chuẩn hóa. Salary/experience không tự suy diễn range khi chỉ có văn bản mơ hồ. Biểu mẫu gợi ý có giới hạn12lines/350chars và warning nguồn dài; HR xem source để bổ sung nội dung.

PDF và parsed JSON lưu private, draft row chỉ metadata/fields/reference. Tối đa100 source JD/công ty (bao gồm published) bằng quota CAS; chưa tự purge. Reader legacy published jobs không đổi. Source company không được tự thay tenant đã chọn. Tiêu chí chấm nội bộ do HR nhập, không được parser tự tạo.

## HTTP/UI

Endpoints recruiter-only `/api/admin/job-drafts`, `/:id`, `/:id/publish`; chi tiết [API_DOCUMENTATION](API_DOCUMENTATION.md). UI **Quản lý tuyển dụng → Đăng tin**: nhập text/PDF, mở bản nháp, đối chiếu source/warnings, sửa/lưu và tích xác nhận. Bản nháp incomplete được lưu, publish incomplete bị server từ chối. Nhập tay cũng có lưu Draft và bắt buộc xác nhận trước publish. POST `/api/admin/jobs` thay contract: `confirmed:true` bắt buộc; frontend/tests đã cập nhật, API cũ thiếu field nhận400.

Confirmed revision được khóa: published job giữ jdVersion/jdDraftId/private parsed reference/confirmedBy/At. Replay cùng revision trả cùng job, không đổi publishedAt. Concurrent edit làm publish CAS thất bại và không để lại job nửa chừng. Không chỉnh draft đã published; rubric chỉnh theo policy khóa ở Phase1 và giữ ngày đăng.

## Bằng chứng và giới hạn

Tests cho text/PDF tiếng Việt, missing confirmation/required fields, company mismatch, candidate/otherHR denial, draft không public, stale/concurrent edits, publish transaction/replay, ngày đăng ổn định và private projection. Manual browser đã chạy text → Draft → save → confirm → public job ở môi trường synthetic local. Kết quả tổng hợp [báo cáo Phase2](PHASE_2_REPORT.md).

Chưa DOCX/OCR, job Closed/Expired/Archived persisted lifecycle, generalized task queue hay human-reviewed parser accuracy. Existing worker stream chỉ xử lý rubric application, không gọi đó là worker JD. Không deploy/IAM/backfill AWS. Rollback đọc source cũ cần giữ document rows/files; ngưng publish endpoint mới thì giữ drafts riêng tư để không mất dữ liệu.
