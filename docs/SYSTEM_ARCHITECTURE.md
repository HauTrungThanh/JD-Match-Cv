# Kiến trúc hệ thống

Intermediate V2: Basic là main backup46b4cdc; Current/Intermediate target và AWS diagram có trạng thái tại [SYSTEM_AUDIT](SYSTEM_AUDIT.md), [PROJECT_SCOPE](PROJECT_SCOPE.md), [FRONTEND_ARCHITECTURE](FRONTEND_ARCHITECTURE.md). Các sơ đồ To-Be/Master bên dưới chỉ định hướng, NLP/semantic không là scope nghiệm thu. Không dùng ADR0010 lịch sử để phủ nhận target rule matching V2; xem ADR0019.

Nguồn quyết định: ADR 0002; data/API chi tiết trong tài liệu cùng tên. Sơ đồ To-Be không phải danh sách dịch vụ đã triển khai.

## System context và use cases — As-Is

```mermaid
flowchart LR
  G[Khách] -->|Xem/tìm tin và công ty| W[JD Match CV]
  C[Ứng viên] -->|Hồ sơ, nộp PDF, theo dõi đơn| W
  H[HR thành viên công ty] -->|Đăng JD, tiêu chí riêng, duyệt CV| W
  W -->|Email reset nếu cấu hình| E[Email provider]
```

```mermaid
flowchart LR
  C[Candidate] --> P(Quản lý profile / PDF)
  C --> A(Ứng tuyển và xem trạng thái)
  C --> R(Gợi ý opt-in)
  H[Recruiter] --> J(Quản lý tin / rubric)
  H --> T(Quản lý công ty / HR)
  H --> S(Duyệt đơn / tải CV có quyền)
  X[Administrator local] --> M(Paged audit / processing metadata)
```

## Container diagram — As-Is

```mermaid
flowchart TB
  B[Browser React/TS + CSS] -->|Cùng origin HTTP| API[Node API + static handler]
  API --> ST[Storage operations]
  ST --> L[Local SQLite + private files]
  ST --> D[AWS DynamoDB + S3 adapter]
  D -->|Application INSERT khi bật async| SW[Lambda review worker]
  SW --> D
```

Local và AWS là hai môi trường lưu riêng, không tự đồng bộ. `backend/index.mjs` bind localhost; `backend/lambda.mjs` phục vụ UI+API qua Function URL. Local review mặc định nằm trong request; cloud async trả pending rồi stream worker persist review. Worker không phụ thuộc thời gian sống HTTP.

## Component diagram — To-Be, refactor dần

Phase2 tách `backend/documents/*`: versioned CV/private JD contracts, ingest/parser và Draft. Phase3 có durable ProcessingTask/local isolated worker/recovery và taxonomy. Phase5 thêm history/profile/lifecycle/administrator modules, giữ modular monolith và adapters. Cloud document worker mới chưa tích hợp. Rubric cũ giữ nguyên; không mở rộng fit ranking theo ADR0010.

```mermaid
flowchart TD
  UI[Feature UI + API client] --> HTTP[Route / request validation / auth]
  HTTP --> APP[Application services]
  APP --> DOM[Domain: workflow / eligibility / score policies]
  APP --> STORE[Store adapters đang có]
  APP --> TASK[Durable processing tasks local]
  TASK --> WORK[Local worker + isolated parser thread]
  WORK --> PARSE[Parser / taxonomy modules]
  PARSE --> DOM
  WORK --> STORE
```

Thiết kế F01: tách workflow hiện tại vào shared domain. Auth/company/profile/store vẫn ở module đang có; không giả vờ đã tách hết api.mjs. Không tạo interface rỗng cho từng hộp trong sơ đồ.

## Trình tự nộp đơn — As-Is

```mermaid
sequenceDiagram
  participant C as Candidate browser
  participant A as API
  participant S as Store
  participant W as Async worker (nếu bật)
  C->>A: POST /api/applications (jobId + PDF hoặc CV version)
  A->>A: Session, role, limits, PDF validation
  A->>S: Read job / existing application
  opt Chọn CV đã lưu
    A->>S: Verify candidate owner + immutable version, read source PDF
  end
  A->>S: Put private file
  alt Local synchronous review
    A->>A: Extract text + evidence
  else Async
    A->>A: pending + rubric snapshot
  end
  A->>S: Atomic create application/public JD snapshot + check job or lock rubric (CAS)
  S-->>A: Saved hoặc conflict
  A-->>C: 201 public application / 409 conflict
  opt Async stream INSERT
    S-->>W: Application key
    W->>S: Read pending + CV
    W->>W: reviewPdf
    W->>S: CAS review state + reviewedAt
  end
```

Khi thất bại, code cố xóa file vừa upload. Sự cố process chết giữa file/DB vẫn cần orphan reconciliation (planned). GSI eventual consistency không dùng làm bảo đảm unique; primary deterministic key + transaction mới là invariant.

## Ranh giới dữ liệu

PublicJob allowlist khác private job. Candidate application projection không chứa evidence/rubric. Public matching tương lai chỉ dựa JD công khai, không phải lọc vài trường của private report. Auth luôn ở server; ẩn URL/button không cung cấp bảo mật.

## CI/CD — local quality gate đã có, deploy vẫn Proposed

```mermaid
flowchart LR
  D[Local diff] --> C[Lint + types + unit/integration]
  C --> B[Build + package validation]
  B --> R[Review / merge khi được yêu cầu]
  B --> P[Cloud diff + regional cost + rollback]
  P --> U[Người dùng duyệt mới]
  U --> A[Deploy staging / bounded verify - Planned]
```

Phase6 thêm lint/types/check/security và GitHub Actions non-deploy Node22.23.5/lockfile, contents:read, không AWS credential/OIDC/deploy. Local gates đã chạy; remote CI chưa xác minh. Cloud rollout vẫn chờ approval mới, không tự deploy khi push.

## Phase5 privacy boundary

Candidate structured profile được lưu additive/CAS, chỉ owner đọc/ghi và không sửa CV PDF. HR history/note tenant-scoped; candidate chỉ xem status và snapshot JD công khai lúc nộp. Job Closed/Archived giữ ứng tuyển cũ nhưng không nhận đơn mới. Administrator local riêng đọc metadata đã redacted; CV read mặc định tắt và cần audit durable trước lấy bytes. Audit scope records có TTL90 ngày/page adapter, không thêm table/GSI. Chi tiết ADR0011–0013 và PHASE_5_REPORT.

## Phase8 — in-app communication local

```mermaid
flowchart LR
  HR[HR status request] --> ATS[Validate ownership + forward transition]
  ATS --> TX[Conditional transaction]
  S[Candidate notification settings] --> TX
  TX --> H[Application and private ATS history]
  TX --> N[Candidate inbox ring100]
  C[Candidate or company HR] --> A[Application participant authorization]
  A --> M[Message dedupe + thread/chunk transaction]
  A --> R[Private read receipt]
```

No external delivery service. Inbox/threads/chunks/receipts primary-key records, bounded state/page reads. Không đưa HR note vào notification. Không email/WebSocket hoặc performance claim cloud. Xem ADR0016 và PHASE_8_REPORT.
