# Roadmap — task nhỏ, tích hợp rồi mới tiếp tục

**Lịch sử trước Intermediate V2.** Roadmap hiện hành tại [ROADMAP.md](ROADMAP.md), phạm vi tại [PROJECT_SCOPE.md](PROJECT_SCOPE.md). Giữ mã/evidence cũ, không dùng các cột phase bên dưới thay số0–7 của V2. ADR0019 cập nhật phạm vi rule-based matching, chưa tự implement engine mới.

Nguồn trạng thái thực tế: [PROGRESS.md](PROGRESS.md). Mỗi task chỉ VERIFIED sau AC có bằng chứng. Không coi toàn bộ phase hoàn thành khi mới có tài liệu thiết kế.

Phạm vi bàn giao cập nhật30/11/2026: NLP/matching nâng cao chỉ dự kiến; AWS rút về tác vụ liên quan tại [ADR0018](adr/0018-delivery-scope-and-aws-service-inventory.md) và [service inventory](AWS_SERVICE_INVENTORY.md). Roadmap tổng thể giữ Phase0–7 theo mục22 PROJECT_SPEC. Cột phase/số nhánh bên dưới giữ làm ánh xạ lịch sử task kỹ thuật; không tạo thêm phase tổng thể. Các task matching deferred không được coi là hoàn tất.

## Dependency graph

```mermaid
flowchart TD
  P00[Phase 0: audit/spec/ADR] --> F01[Shared workflow policy]
  F01 --> F02[Deadline eligibility]
  F02 --> F03[Backend rubric score parity]
  F03 --> P10[Access patterns + migration contracts]
  P10 --> P20[CV versions]
  P20 --> P21[Structured PDF parsing]
  P21 --> P24[Taxonomy]
  P10 --> P23[JD draft lifecycle]
  P24 --> P25[Durable processing + recovery]
  P23 --> P25
  P24 --> P30[Versioned hybrid baseline]
  P25 --> P30
  P30 --> P31[Private ranking / public report]
  P31 --> P32[Cached opt-in recommendations]
  P32 --> P33[Reproducible evaluation]
  P10 --> P40[ATS history + migration]
  P40 --> P50[Administrator + audit]
  P33 --> P70[Cloud validation proposal]
  P50 --> P70
  P33 --> P80[Optional semantic experiment]
```

## Must-have

| ID / Phase | Task và phạm vi | Depends | Acceptance criteria |
|---|---|---|---|
| P00 / 0 | Audit app/reference; spec, docs map, ADR, roadmap | — | Source paths/pinned commits, gap 8 cột, as-is/to-be và evidence phân biệt; baseline test/build |
| F01 / 1 | Shared ATS hiện tại, API/UI/types/package | P00 | Giữ 4 labels/skip-forward/idempotency; reject backward/invalid; matrix, API ownership/CAS, types/build |
| F02 / 1 | Eligibility deadline dùng chung apply/recommend/UI | F01 | Test trước/đúng/sau cuối ngày VN; stale request bị server từ chối; thiếu/invalid có policy rõ; ngày đăng không đổi |
| F03 / 1 | Đưa rubric evaluation thành backend domain | F02 | Parity score/filter với fixtures hiện tại; pending/manual=null; response chỉ HR; UI dùng contract, không logic trùng |
| P10 / 2 | Entity contracts + access-pattern/migration design | F03 | SchemaVersion, key/index/retention/size, dry-run legacy fixture, rollback trước ghi dữ liệu thật |
| P20 / 2 | CV CRUD, default/version + ownership | P10 | Nhiều CV, preview riêng tư, đổi default/delete/version; application giữ version đã nộp; unauthorized tests |
| P21 / 2 | PDF thành structured data có source/warnings | P20 | vi/en text fixtures; contact/skills/experience fields có evidence; unknown != 0; không log PII |
| P23 / 2 | JD input → parse → Draft → confirm → publish | P10 | Backend chặn publish thiếu duyệt; draft không public; owner/version/CAS; dates và deadline đúng |
| P24 / 3 | Taxonomy aliases versioned | P21 | AWS/React.js/JS/K8s và boundary/ambiguous fixtures; cập nhật catalog không sửa engine |
| P25a / 3 | ProcessingTask local state machine + adapter | P21,P23,P24 | Pending/Processing/Completed/Failed, dedupe/lease/retry test có fault injection, API status thật |
| P25b / 3 | Producer/worker integration + reconciler local | P25a | DB-write/enqueue failure, worker crash/replay/timeout, bounded retries và recover test; chưa đổi cloud |
| P30a / 4 | Skills/experience/location components | P24,P25b | Unknown state; overlap merge; current date injected; relevant != total; source version/evidence |
| P30b / 4 | TF-IDF cosine + configurable 40/20/30/10 | P30a | Weights sum/version, corpus version, empty input/no skills safe, deterministic results, no sensitive features |
| P31 / 4 | Persist results và report/rank contracts | P30b | Run CV/JD/config version; public/private projections tested; pagination; stable ties; no auto reject |
| P32 / 4 | Opt-in recommendation cache/invalidation | P31,F02 | Only eligible; off không chạy; CV/JD/config change invalidates; reason từ public JD |
| P33a / 4 | Dataset và label protocol | P30a | Synthetic/licensed, dedupe split theo CV/JD families, human labels, provenance; không tạo accuracy giả |
| P33b / 4 | Eval CLI baseline/improvement và metrics | P33a,P32 | Same split/seeds, version+hash outputs; P@K/NDCG/skill P/R + actual latency; report unknown/limits |
| P40a / 5 | ATS transition/history migration plan | P10 | Mapping ambiguous ended giữ nguyên/needs-review; actor/time/note contract, dry-run + rollback tests |
| P40b / 5 | ATS API/UI/history tích hợp | P40a | Validated transitions, append history atomic, retry idempotent, concurrent update and ownership tests |
| P41 / 5 | Candidate profile structured fields | P20,P40b | Skills/experience/education/certifications/projects/languages/preferences opt-in; bounded validation/CAS, owner-only, unknown safe; không ghi đè CV gốc |
| P42 / 5 | Job Closed/Expired/Archived lifecycle | P23,P40b | Explicit transitions/version, deadline-derived expiry, close blocks apply/recommend, preserve application JD snapshot; company ownership/concurrency/API/UI tests |
| P50a / 5 | Role Administrator riêng và scoped policies | P40b | HR không có admin quyền; deny-by-default; quyền xem CV riêng được audit |
| P50b / 5 | Admin processing/errors/audit UI | P50a | UI/API thật, actor/action/resource/time + redaction, pagination, access denial tests |
| P70a / 6 | Cloud proposal và rehearsal local | P41,P42,P50b; P33 deferred ADR0010/0014 | Template diff, IAM/packaging checks, rollback, test evidence, region prices + usage assumptions; chờ duyệt; không claim model evaluation |
| P70b / 6 | Cloud rollout + bounded verification | P70a + duyệt mới | Deploy được duyệt, budget/stop conditions, measured metrics rõ; không dùng cost formula như hóa đơn |

## Should-have

Implementation gate: P30a–P33b are deferred by [ADR0010](adr/0010-no-automated-fit-ranking.md); they are not an active implementation phase. The original Master Prompt remains preserved in PROJECT_SPEC.

| ID | Phạm vi | Depends | Acceptance criteria |
|---|---|---|---|
| P22a | DOCX extraction local | P21 | ZIP expansion/size/path safety; vi/en fixtures và warnings; không thêm OCR cùng task |
| P22b | OCR benchmark, rồi adapter riêng | P22a | Scan dataset, language/native dependency/license và CPU/RAM/latency measured; timeout/resource limits |
| P51a | Thông báo đổi trạng thái | P40b | Event dedupe, privacy, failure retry, user settings; test nội bộ trước email thật |
| P51b | Messaging theo application/company scope | P50a | Participant auth, read state, limits, pagination; cấm đọc chéo tenant |
| P60a | Cursor API jobs + filters | P10 | Contract tương thích, index query có bound, tie/date order và next cursor tests |
| P60b | UI paging/search dùng cursor | P60a | Giữ 2 cột/5 hàng; loading/error/empty, filters reset; responsive regression |
| P61a | Lint + scripts check:types | F01 | Cấu hình ít noise, không mass-format; commands chạy local, existing checks pass |
| P61b | CI non-deploy/security scan | P61a | Pipeline không AWS secrets/deploy, pinned runtime, lockfile, types/test/build/scan; findings không che |
| P62 | CDN/ảnh cache proposal | P60b | Cache policy tránh session/API/PII, current asset bytes và equivalent before/after; cloud chờ duyệt |

## Nice-to-have

P80 chỉ sau baseline/evaluation: thử embedding đa ngôn ngữ cùng dataset/split, ghi model/license, quality/latency/RAM/cost; chỉ tích hợp khi có lợi ích đo được. Vector DB, Step Functions, ECS, Cognito là lựa chọn cần đánh giá, không phải checklist phải triển khai.

## Cổng nghiệm thu

Mỗi task: git status → đọc ADR/contract → sửa một vertical slice → test unit/integration và build → cập nhật PROGRESS/CHANGELOG. Nếu AC chưa đạt, sửa task đó; không chuyển task để tăng số lượng. Migration production, cloud mutations, paid OCR/model luôn cần phê duyệt mới.

Hoàn thành toàn bộ task trong một phase rồi commit/push nhánh riêng theo ADR0005: `phase-0-system-audit`, `phase-1-business-rules`, tiếp theo đặt tên theo phạm vi đã chốt. Không có `codex` trong tên nhánh. Phase1 chỉ nghiệm thu khi F01, F02 và F03 đều VERIFIED; không coi F01 hoàn thành là xong cả phase. Không tự merge main hoặc deploy khi push.
