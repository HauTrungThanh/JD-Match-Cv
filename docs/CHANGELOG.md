# Changelog

## Unreleased — Phase 1 / phase-1-business-rules

- Base: Phase 0 commit `f4aa64c029def8251abdafee01ec60c7d3411a89`, đã push và xác minh remote. Main chưa merge/thay đổi.
- F01: shared forward-only workflow, immutable labels, unknown state409, idempotency/ownership/concurrent CAS tests.
- F02: Vietnam deadline policy shared by server/UI, rechecked before acceptance write, cleanup for upload crossing midnight, expired/invalid jobs excluded from recommendations; public availability snapshot added.
- F03: backend pure weighted rubric assessment with version/component points; UI consumes private API assessment, no frontend score arithmetic. Pending/manual/invalid/version mismatch stay unscored. Public/candidate responses remain free of rubric/assessment.
- No dependency, database migration, infrastructure change or AWS deployment. Complete phase tests/build/package evidence is recorded in PROGRESS before commit/push.

## 2026-11-29 — Phase 0 / phase-0-system-audit

- Preserved the user's complete Master Prompt in `PROJECT_SPEC.md`; appended section 27 and new local-only AWS gate.
- Added docs ownership map, current system/reference gap analysis, data/API/architecture/security/testing/processing/evaluation/deployment docs, roadmap and ADRs.
- Corrected AWS IAM transaction hypothesis in docs; existing PutItem/UpdateItem correspond to transaction Put/Update actions.
- Added user's one-phase/one-branch workflow, descriptive commits, push after phase acceptance, no codex branch prefix, no implicit main merge/AWS deployment.
- Runtime changes for F01 belong to Phase 1 and are excluded from this phase's commit.
- Phase 0 index snapshot independently verified: 12 tests passed and TypeScript/build/compression passed; source runtime unchanged. Lint/browser E2E/AWS/model quality unverified.
- Evidence/results in `PROGRESS.md`.
