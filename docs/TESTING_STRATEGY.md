# Testing strategy và bằng chứng

## Current commands

- `npm.cmd test`: Node built-in tests under `backend/tests/*.test.mjs`, local temp SQLite/files; no personal CV.
- `npm.cmd run build`: `tsc --noEmit`, Vite production bundle, Brotli/gzip asset generation.
- No `lint` script, no ESLint/Prettier test and no project `.github` CI at audit baseline.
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

Phase2 final automated API/unit suite36 tests, type/build/package checks and manual in-app-browser verification use synthetic data in isolated `.local/phase-2-browser-data`, never cloud or existing local user DB. Exact results [PROGRESS](PROGRESS.md), report [PHASE_2_REPORT](PHASE_2_REPORT.md). Manual browser checks cover rename/history/parsed CV, saved-CV submit, text JD Draft/save/review/publish and responsive samples; not automated E2E or full device matrix. No lint configured. Real Vietnamese extraction fixture has synthetic ToUnicode map, not an external licensed font or personal PDF.

See `PROGRESS.md` with exact baseline test/build and post-change evidence. Local wall time/measurements never stand in for Lambda billed duration.
