# CV parsing — As-Is và To-Be

## As-Is — Phase7 local P20/P21/P22a/P24/P25

Thư viện nhiều CV có versions bất biến; upload local tạo durable task, worker chạy unpdf, lưu JSON structured riêng tư cùng parserVersion `cv-sections-v2`, taxonomy version, canonical skills, source/evidence offsets trên normalizedText và số trang. Endpoint parsed chỉ candidate owner. CV mẫu tiếng Việt Unicode có ToUnicode và PDF ASCII tiếng Anh đã qua extraction tests; đây là fixtures tổng hợp, chưa đánh giá nhiều cột/scan hay precision/recall trên corpus thật. Reader vẫn hỗ trợ parser v1 đã lưu, không tự reparse.

Parser nhận diện headings vi/en, NFC, loại control chars/deduplicate section tokens; contact/name chỉ khi có nội dung ghi rõ. Skills/tools, experience ranges, declared years (không xác minh), education/certificates/projects/languages; thiếu/null giữ unknown, không suy ra0 năm. Không có age/gender/race/religion/photo trong structured fields. Raw normalizedText có thể chứa PII, chỉ ở private object, không log/trả qua public API. Mỗi version giữ file gốc; parser lỗi/scan/ít chữ trả Failed + safe errorCode, HR vẫn xem PDF trong đơn. Legacy versions là Unprocessed cho đến upload phiên bản mới; không backfill thật.

Giới hạn PDF3MiB/40pages/120000chars, parsed JSON1.5MiB, image decode16MP và isEvalSupported=false. Kiểm tra pages trước fan-out. Worker thread local có timeout15s/V8 heap bounds; không phải malware sandbox hoặc bound toàn bộ native/RSS memory. Local ingestion ngoài HTTP, dynamic state từ task; cloud compatibility vẫn đồng bộ vì chưa duyệt queue mới. Chi tiết [processing/recovery](PROCESSING_PIPELINE.md). Chưa OCR; matching fit/ranking deferred ADR0010.

Phase7 thêm DOCX cho library/version và JD draft, sourceType optional, extractor `docx-text-v1`, exact Unicode body text/evidence với warnings text-only/logical pages. ZIP bounds256entries/12MiB tổng/8MiB entry/2MiB XML/ratio200; chặn path traversal, duplicate/overlap, macro/embedded/ActiveX/encryption/ZIP64/DTD/CRC lỗi, không extract ra disk hoặc fetch ngoài. XML UTF-8 dùng saxes; tài liệu mã hóa khác/ảnh/header/footer/chart chưa hỗ trợ. DOCX tải attachment đúng MIME/no-store. CV DOCX nộp thẳng hoặc từ library được pin riêng và chỉ HR xem thủ công, **không nối vào scorer PDF**. [ADR0015](adr/0015-bounded-docx-ingestion.md), [Phase7 report](PHASE_7_REPORT.md).

Bằng chứng: [32 test pass](verification/2026-11-29-p21-test.txt), [types/build](verification/2026-11-29-p21-build.txt). Không có AWS measurements/model accuracy claims.

## Luồng screening hiện giữ nguyên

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

Screening được kích hoạt bởi ứng tuyển, giữ heuristic rubric có sẵn và không lấy structured parser làm bằng chứng năng lực tự động. `reviewPdf` và recommendation dùng chung bounded extraction, hiện vẫn trích từng lần. Thư viện profile có structured JSON riêng ở phần trên. Report candidate không trả rubric nội bộ. Stream review lỗi có retry và recovery cho application pending; chưa tổng quát thành ProcessingTask hay test đầy đủ crash cases.

## Thiết kế ingestion — PDF/DOCX đã có; OCR còn planned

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
  K --> L[Human review; fit matching deferred ADR0010]
  I -->|failure| Z[Bounded retry → failure state/manual route]
```

Fields planned: skills/tools with exact source snippets, experience timelines and unknown values, education, certifications, projects, languages/location only if supplied; contact only for owned profile. Never infer age/gender/religion/race/photo. Keep extraction evidence/source coordinates and parser/taxonomy versions. Do not log raw text/contact. If encrypted object stores raw text, apply retention and access policy first; DynamoDB item inline bound 400KB.

## Parser quality/evaluation gate

Synthetic or licensed vi/en CV PDFs, text/scan/empty/corrupt/multi-column/oversized/adversarial files; manually labeled field/evidence spans. Measure per-field precision/recall/F1, unsupported inference count (must0 in fixtures), parse failures and resource/latency per runtime. Do not interpret confidence as probability without calibration. OCR engine/voice/model not selected before local compatibility, license, quality, resource and cost benchmark. Use no personal CV.

## Acceptance/rollback

Valid legacy PDF still renders and applications pin original CV. Parser result is additive/versioned; failure preserves file and enables manual review, not empty zero-experience claims. Avoid destructive replacement. Rollback reader/feature flag while retaining version data; cloud/retention migration awaits separate approval.
