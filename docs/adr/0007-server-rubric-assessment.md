# ADR 0007 — Rubric assessment ở backend

- Ngày: 29/11/2026.
- Trạng thái: Accepted, task F03 trong phạm vi refactor local đã duyệt.

Tách weighted evidence evaluation thành pure function trong backend/matching/rubric.mjs. Điểm giữ công thức cũ cho dữ liệu hợp lệ: round(100 × matchedWeight / totalWeight). Required match count/filter giữ nghĩa cũ; pending/manual không có số điểm. Invalid criteria/evidence hoặc version drift thành manual/null, không biến thành0 hoặc NaN.

PrivateApplication thêm assessment{algorithmVersion,criteriaVersion,score,status,reason,requiredMatched,requiredCount,matchedWeight,totalWeight,criteria[]} chỉ sau khi kiểm tra quyền company/job. Component points cũng do backend tính. UI nhận kết quả và giữ presentation/filter/sort; không tự tính lại weighted score.

Đọc rubric mới nhất sau list applications để tránh mismatch khi first application vừa khóa tiêu chí. Snapshot phải khớp version/nội dung rubric; không xếp hạng khác version như cùng thước đo. Candidate/public projections không trả assessment, rubric hoặc evidence. Workflow state vẫn tách screening status.

Đây là rubric-evidence-v1, chưa phải hybrid40/20/30/10 hoặc độ chính xác mô hình. Assessment tính khi đọc, chưa persist MatchingResult/Run; việc đó ở Phase4. Không migration dữ liệu hay cloud change. Rollback backend/private type/UI/package cùng nhau. Nghiệm thu bằng parity matrix, invalid/manual/pending cases, integration ownership/privacy/CAS và build/package.
