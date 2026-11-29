# Matching — tách ba mục đích, As-Is / Proposed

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
