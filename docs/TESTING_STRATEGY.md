# Testing strategy và bằng chứng

## Current commands

- `npm.cmd test`: Node built-in tests under `backend/tests/*.test.mjs`, local temp SQLite/files; no personal CV.
- `npm.cmd run build`: `tsc --noEmit`, Vite production bundle, Brotli/gzip asset generation.
- Từ Phase6: `npm.cmd run lint`, `npm.cmd run check:types`, `npm.cmd run check` gộp lint/types/test/build; `npm.cmd run check:security` source guard giới hạn. CI non-deploy trong `.github/workflows/local-quality.yml`; remote run cần kiểm chứng riêng.
- These do not test browser E2E, Lambda, AWS, measured cost, concurrent AWS load or model quality.

Sau build và đóng gói offline local, chạy `node scripts/check-local-foundation.mjs` để kiểm tra tài liệu chủ, section27, liên kết file Markdown (không truy cập web), relative runtime imports và hash source/artifact, import API/shared policy. Script không khởi tạo handler Lambda hoặc gọi AWS. Nó không thay SAM validation, kiểm tra dependency động hay browser E2E.

## Task gate

For each change: unit tests for pure rules → API integration with temporary store and guest/candidate/HR/other-company sessions → frontend type/build → regression tests for kept UI/data contracts → package local if shared backend imports change. Tests assert negative cases and exact public/private projection.

## Matrix

| Area | Edge cases |
|---|---|
| Dates/deadline | VN midnight, final second, leap/date invalid, missing, future published, expired apply |
| PDF | valid text, no text/scan, corrupt, spoofed extension/signature, empty, >3MiB, malicious page count |
| Criteria | no rubric, required/all optional, zero weights invalid, criteria edit vs first application CAS |
| Parser | VI/EN headings, duplicate, overlap, null unknown, unsupported input, provenance |
| Async | duplicate event, conditional conflict, crash before/after writes, stale lease, exhausted retries, recovery |
| ATS | full N×N transitions, forward skip, backward, same, invalid stored status, invalid request, simultaneous HR |
| Privacy | off opt-in, cross-account CV/profile/application, cross-company rubric, public field allowlist |
| API/UI | 401/403/404/409/413/415/422/429, keyboard/status semantics, responsive content overflow |
| Matching | deterministic empty/ambiguous, unknown != zero, component breakdown sum, fixed data version |
| AWS | SAM/template/IAM validation local only; cloud metrics require authorized AWS test separately |

Master Prompt yêu cầu kiểm thử từng task. Chỉ báo passed cho kiểm tra thực sự đã chạy; không suy ra kiểm thử bảo mật hay responsive từ kết quả build.

## Baseline and current task

Phase3 final automated API/unit suite47 tests, type/build/package checks and manual in-app-browser verification use synthetic data in ignored `.local/phase-3-browser-data`, never cloud or existing local user DB. Exact results [PROGRESS](PROGRESS.md), report [PHASE_3_REPORT](PHASE_3_REPORT.md). Manual browser checks cover pending→completed CV parsing, structured fields, Pending JD→worker complete→private Draft review; not automated E2E/accessibility audit or full device matrix. Lint lúc Phase3 chưa cấu hình. Real Vietnamese extraction fixture has synthetic ToUnicode map, not an external licensed font or personal PDF. Phase2 prior browser test/report retained.

Phase6:60 tests, lint/types/build, offline artifact checks và advisory/source guard; rehearsal payload dùng chung cloud runner nhưng chạy local API. Guard chỉ high-confidence patterns, không comprehensive secret scan/pentest; npm audit là snapshot advisory registry. Chi tiết và logs tại [Phase6 report](PHASE_6_REPORT.md). Không chạy cloud runner/preflight/collect.

See `PROGRESS.md` with exact baseline test/build and post-change evidence. Local wall time/measurements never stand in for Lambda billed duration.

Phase5 evidence: full57 tests pass, TypeScript/build, offline package/source hash checks; targeted ATS/profile/lifecycle/admin tests và manual browser synthetic candidate/HR/operator. Browser kiểm tra save/reload, note/timeline, one-way controls, close/archive, candidate snapshot sau archive và admin errors/audit. Viewports390/1280/1440 chỉ là samples, không phải automated E2E hoặc accessibility audit. Xem [Phase5 report](PHASE_5_REPORT.md) và PROGRESS cho logs/giới hạn. Không mở rộng scoring/ranking cũ hoặc kiểm thử cloud.

Phase8:67 tests,4 targeted communication cases có fault injection trước/sau commit, opt-out race, tenant/revocation denial, concurrent idempotency, ring/chunk pagination và monotonic receipt. No-op ATS regression quan sát cả update và transaction writes. Manual browser local candidate/HR send/reply/status notification/read/settings-reload, console0errors và mobile390/desktop1280 DOM overflow samples; chi tiết [Phase8 report](PHASE_8_REPORT.md). Không coi API test plain text là chứng minh browser escaping; UI hiển thị React text và không HTML rendering.

Phase9:70tests, local legacy index rebuild/reopen/rollback, tuple EXPLAIN SEARCH, dates/ties/filter/sparse pagination/cursor/privacy/API gating và facet cap. Browser10desktop/5mobile cards, next/filter reset/detail; synthetic500/10k sequential payload benchmark, không concurrent/cloud. [Report](PHASE_9_REPORT.md), raw samples và commands tái lập trong scripts/benchmark-job-search.mjs. CompanyProvider vẫn legacy/unbounded, không coi benchmark jobs là toàn browser journey.
