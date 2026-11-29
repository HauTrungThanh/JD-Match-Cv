# CV parsing — As-Is và To-Be

## As-Is

```mermaid
flowchart LR
  U[Ứng viên chọn PDF <=3MiB] --> V[Multipart + extension + %PDF signature]
  V --> S[Private file store]
  S --> L{Local request hay AWS async}
  L -->|Local/default| P[unpdf extract text]
  L -->|AWS stream| Q[Pending application + criteria snapshot]
  Q --> W[review-worker đọc CV PDF]
  W --> P
  P --> E[Exact label/context heuristic]
  E --> R[matched / missing / review + quote]
  R --> D[HR projection]
  E --> F[Không đọc được / text ít]
  F --> M[HR xem PDF gốc]
```

Pipeline được kích hoạt bởi ứng tuyển; đây chưa phải CV parser lưu dữ liệu cấu trúc. `reviewPdf` trích văn bản từng lần; không OCR, DOCX, malware scan, section/schema parser. Upload CV profile chỉ lưu PDF. Report của candidate không trả rubric nội bộ. Async review lỗi có retry của stream và recovery script cho application pending; chưa tổng quát thành ProcessingTask hay test đầy đủ crash cases.

## To-Be, chia tasks P20/P21/P22/P25

```mermaid
flowchart TD
  A[Upload + size/type/signature/page limits] --> B[Private immutable CV version]
  B --> C[Idempotent processing task]
  C --> D{MIME/container inspected}
  D -->|PDF text| E[PDF extraction]
  D -->|DOCX| F[DOCX extraction]
  D -->|Scan low text| G[Bounded OCR adapter, after benchmark]
  D -->|Invalid/unsafe| X[Reject with safe error]
  E --> H[Normalize, section split, deduplicate]
  F --> H
  G --> H
  H --> I[Structured fields + provenance + confidence + warnings]
  I --> J[Candidate review / correction]
  J --> K[Versioned normalized profile]
  K --> L[Recompute only affected recommendations/matches]
  I -->|failure| Z[Bounded retry → failure state/manual route]
```

Fields planned: skills/tools with exact source snippets, experience timelines and unknown values, education, certifications, projects, languages/location only if supplied; contact only for owned profile. Never infer age/gender/religion/race/photo. Keep extraction evidence/source coordinates and parser/taxonomy versions. Do not log raw text/contact. If encrypted object stores raw text, apply retention and access policy first; DynamoDB item inline bound 400KB.

## Parser quality/evaluation gate

Synthetic or licensed vi/en CV PDFs, text/scan/empty/corrupt/multi-column/oversized/adversarial files; manually labeled field/evidence spans. Measure per-field precision/recall/F1, unsupported inference count (must0 in fixtures), parse failures and resource/latency per runtime. Do not interpret confidence as probability without calibration. OCR engine/voice/model not selected before local compatibility, license, quality, resource and cost benchmark. Use no personal CV.

## Acceptance/rollback

Valid legacy PDF still renders and applications pin original CV. Parser result is additive/versioned; failure preserves file and enables manual review, not empty zero-experience claims. Avoid destructive replacement. Rollback reader/feature flag while retaining version data; cloud/retention migration awaits separate approval.
