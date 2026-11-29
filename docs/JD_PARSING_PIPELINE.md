# JD parsing và publish lifecycle

## As-Is

HR nhập biểu mẫu tại `PostJobForm`; `POST /api/admin/jobs` xác thực rồi lưu job đã public ngay. Backend sinh criteria ids/date. Có UI lọc fields nhưng chưa upload tài liệu JD hoặc state Draft/Published/Closed/Expired/Archived. Criteria là rubric riêng; chỉnh trước application đầu, transaction đầu khóa snapshot. Không để rubric đi vào public projections.

Reference parser `jd_parser.py` tìm heading, skills/seniority/workmode heuristic; CreateJob có UI “draft” extraction nhưng payload default `status=open`. Không có bằng chứng backend bắt buộc confirmation, nên không coi đó là enforce Draft.

## To-Be pipeline

```mermaid
sequenceDiagram
  participant H as HR
  participant A as API
  participant P as JD parser
  participant S as Store
  H->>A: Text form hoặc PDF/DOCX
  A->>A: Validate role, tenant, size/type
  A->>P: Parse + provenance/warnings
  P-->>A: Candidate fields + confidence/source ranges
  A->>S: Save Draft jdVersion N + parserVersion
  A-->>H: Draft, chỉ HR trong tenant
  H->>A: Review/edit/confirm exact version
  A->>S: CAS confirmedBy/At + publish status
  Note over A,S: Chỉ Published, chưa deadline mới public/eligible
```

JD extractable fields: title, company link, description/responsibilities, required/nice skills, experience range, education, salary, job category, seniority, type/work mode/location, benefits, deadline. Parsed field missing/ambiguous thành warning/null; không tự đặt `0`, không tự publish, không suy diễn salary/requirement.

Lifecycle target: Draft → Published → Closed/Expired → Archived theo transition policy; Expired có thể được tính động từ deadline nhưng nguồn state/public contract phải nhất quán. Rubric private, version riêng; rubric update không thay đổi `publishedAt` và không tự re-run các đơn đã snapshot.

## Bảo đảm và kiểm thử

Draft private ngay cả khi biết ID; cross-company forbidden. Confirmation CAS theo jdVersion; stale409. Public GET chỉ allowlist Published. Validation date cuối ngày Vietnam; deadline trước ngày hiện tại không publish. Test empty/incomplete/ambiguous JD, hostile PDF, multiline content, duplicate request, concurrent edit, projection leakage. Rollback không đổi public payload cho legacy jobs; dual-reader/migration trước khi gắn status mới. Chưa triển khai; P23.
