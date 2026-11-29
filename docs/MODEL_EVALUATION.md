# Model evaluation — chưa có ground truth

## Trạng thái hiện tại

Repo có PDF evidence tests và sample score arithmetic, không có relevance dataset/CV labels hoặc benchmark. 54 demo jobs, 8 companies synthetic chỉ demo UI; không được suy ra accuracy, precision hay tuyển dụng thực tế. Task này không chạy model/corpus.

## Protocol trước khi nêu hiệu quả

1. Chỉ synthetic hoặc public/licensed data với provenance, license, transform, hash. Không đưa CV cá nhân/private docs vào repo.
2. Define relevance labels (0 irrelevant, 1 related, 2 strong) theo public JD; two-reviewer subset và disagreement adjudication; không dùng rubric HR riêng làm candidate-facing label.
3. Deduplicate exact/near-identical CV/JD. Group split theo candidate and job family/company to prevent leakage; freeze train/dev/test and seed before tuning.
4. Compare same held-out pairs: keyword, current heuristic, rule/TF-IDF, hybrid; embedding only after baseline. Hyperparameters selected on dev only.
5. Report n per class, missing-field coverage, precision/recall/F1 per extracted field, P@5/10, MRR, MAP/NDCG@K, confidence intervals where sample supports them, manual-label disagreement, runtime and version/hash.
6. Slice vi/en, fresher/no-exp/remote/insufficient text; privacy/fairness features excluded. Inspect false positive/negative examples with synthetic IDs.
7. Run local `npm` test suite/build for software behavior. Document boundaries: not Lambda duration, not load, not AWS invoice.

No labels currently; therefore no model accuracy claim. If sample is too small, mark exploratory with wide uncertainty; don't fill empty metrics with zero or synthetic “results”.
