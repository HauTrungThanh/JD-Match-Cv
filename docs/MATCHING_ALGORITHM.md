# Matching — tách ba mục đích, As-Is / Proposed

## Intermediate V2 — proposal hiện hành30/11/2026

V2 yêu cầu rule-based matching không training ở P0; chưa triển khai engine/report mới. Phạm vi deferred cũ được cập nhật qua ADR0019, phần Master research dưới đây giữ làm lịch sử. Không thay rubric hiện có hoặc hiển thị trọng số đề xuất như số đã benchmark.

### No-training design đề xuất

- Module domain riêng, input CV immutable version + JD public version/fields + config version + `now` injected; không đọc trực tiếp API/UI hoặc dùng ngày hiện tại hardcode.
- Required skills50%, experience25%, preferred skills15%, location/work mode10% là **đề xuất V2**, chưa tối ưu thực nghiệm. Giữ rubric private hiện tại như baseline khác thuật toán.
- Canonical skill IDs/aliases và word boundaries; `matched = CV ∩ JD`, `missing = JD − CV` khi nguồn CV xác định được; không suy diễn skill từ tên trường/công ty.
- JD không yêu cầu component: `not_applicable`, bỏ weight rồi normalize các weight còn áp dụng. Không yêu cầu kinh nghiệm khác với CV thiếu kinh nghiệm.
- CV thiếu bằng chứng component đang áp dụng: `unknown`, contribution=null. Baseline bảo thủ đề xuất score=null nếu còn active unknown; trả coverage/warnings để bổ sung. Không đánh unknown thành0 hoặc đủ điểm; cần duyệt policy trước code.
- Với skill sets có bằng chứng: component=`matchedCount/requiredCount`; preferred độc lập, không có preferred thì N/A. Experience=`min(unionExperienceMonths / requiredMonths,1)` chỉ khi dates/declared source đủ căn cứ; merge overlapping intervals, present dùng injected now. Nếu không xác định được thì unknown; không tự đổi total thành related experience.
- Location/work mode dựa địa điểm/preferences tự khai đã chuẩn hóa và JD onsite/hybrid/remote; dữ liệu không có thì unknown. Không mặc định remote luôn phù hợp khi người dùng chưa khai nhu cầu.
- `score = 100 × Σ(activeWeight × knownComponentRatio) / Σ(activeWeight)` chỉ khi toàn bộ active components xác định; no active component thìnull. Làm tròn ở presentation, lưu value/config/version đầy đủ.
- Output proposed MatchingRun/Result: CV/JD version, algorithm/config/parser/taxonomy versions, matchedAt, breakdown/unknown/N/A, data completeness, matched/missing/preferred skills và evidence/warnings. Kết quả cũ khi CV/JD/config đổi phải stale, không sửa snapshot đơn đã nộp.
- Ranking chỉ HR trên đơn thuộc tin/công ty có quyền; numeric score desc, stable tie bằng submittedAt/id, unknown riêng. Không lọc hồ sơ ngoài quyền hoặc auto reject/hire. Job recommendations opt-in/off=no processing, chỉ JD public đang nhận đơn, không trả private rubric/weights của công ty.
- Candidate report chỉ từ JD công khai. HR rubric riêng không được đưa vào candidate payload để hiển thị score breakdown mới. CV improvement chỉ gợi ý bổ sung thông tin có thật, không hướng dẫn thêm kỹ năng không có.

### Functional evaluation nhỏ

Synthetic CV/JD fixtures: full/partial/no skills, alias ngắn C/R/Go, no-experience JD, unknown CV dates, overlaps/present, no preferred, remote explicit/unknown, empty/corrupt documents, version drift, ties/cross-tenant/opt-out. Assert score bounds/null/N/A, weights sum, deterministic repeated run, evidence and privacy. Ghi latency thực khi chạy; không đổi score thành Accuracy hoặc tạo P@K khi chưa có human labels.

TF-IDF optional P1; embeddings/NLP/model training Master P2. Schema/algorithm switch/ATS migrations cần proposal+backup/rollback+confirmation trước thực hiện. Phase0 chỉ đánh giá/design, không triển khai4components/rankingV2 hoặc bịa evaluation metrics.

## As-Is không phải một model duy nhất

1. **HR rubric review:** `reviewPdf` kiểm tra nhãn tiêu chí có bằng chứng trong PDF; câu/ngữ cảnh yếu đặt trạng thái review. Từ Phase1/F03, `backend/matching/rubric.mjs::evaluateApplication` cộng weighted evidence, trả assessment/required counts/component points cho HR; UI không tự tính điểm. Đây là quy tắc kiểm tra evidence theo rubric công ty, không phải semantic CV–JD model hay tuyển tự động. Pending/manual/invalid/version mismatch không có số điểm.
2. **Candidate recommendation:** opt-in, parse lại CV rồi token overlap với title/public fields, tối đa8. Phase1/F02 đã loại deadline expired/invalid; chưa có job lifecycle đầy đủ hoặc cache/versioned results. Không dùng rubric HR.
3. **Job search:** keyword/filter, không có scoring ML.

## Proposed research baseline (chưa triển khai)

```text
required/nice skill evidence 40% + related experience 20%
+ TF-IDF cosine 30% + location/work-mode 10%
```

Đây là giả thuyết baseline từ spec/reference, **không** là trọng số đã benchmark. Từng feature cần có value/unknown và evidence; missing parser field không đồng nghĩa zero. Nếu required skills rỗng, score component là unknown hoặc normalize over available evidence theo policy có version, không cấp đủ 40 điểm mặc định. Total/related experience phân biệt; overlapping intervals merge; present lấy injected `today`; không cộng trùng. Location remote/work eligibility chỉ dựa thông tin khai rõ. Không dùng age, gender, race, religion, photo hoặc proxy không liên quan.

Skill extraction target alias taxonomy (canonical ID + locale + source + span) thay substring `JS`/`AWS` toàn văn. TF-IDF Việt cần preprocessing/ngram/language evaluation; reference English stop_words không đủ chứng minh.

## Versioned contract target

`algorithmVersion`, `configHash`, component weight/version, CV version/parser version, JD version/public snapshot, `matchedAt`, model status, `score:number|null`, breakdown unknown flags, matched/missing/nice skills with evidence, related experience/range/overlap, location reasoning, reason codes, review-needed. Private HR rubric reports không được suy ra từ response public. Candidate-facing reasons dẫn tới public JD.

Rank chỉ là gợi ý HR, không auto shortlist/reject. Stable tie order; confidence không lẫn score. Human review và explanation kiểm tra accessibility.

## Evaluation gate P30/P31/P33

Labeled CV–JD relevance pairs synthetic/licensed, independent human labels, disagreement log; split theo CV/JD family để chặn leakage. Cùng fixed split compare keyword, current rubric baseline, TF-IDF, hybrid, optional multilingual embedding. Report P@K, MRR/MAP/NDCG; skill P/R; calibration/coverage, disagreement, latency/resources. Matching score không gọi accuracy. Publish only measured outputs + dataset hash/code/config/seed. Chưa có dataset/metric hiện tại.
