# Changelog

## 2026-11-29 — Phase 0 / phase-0-system-audit

- Preserved the user's complete Master Prompt in `PROJECT_SPEC.md`; appended section 27 and new local-only AWS gate.
- Added docs ownership map, current system/reference gap analysis, data/API/architecture/security/testing/processing/evaluation/deployment docs, roadmap and ADRs.
- Corrected AWS IAM transaction hypothesis in docs; existing PutItem/UpdateItem correspond to transaction Put/Update actions.
- Added user's one-phase/one-branch workflow, descriptive commits, push after phase acceptance, no codex branch prefix, no implicit main merge/AWS deployment.
- Runtime changes for F01 belong to Phase 1 and are excluded from this phase's commit.
- Phase 0 index snapshot independently verified: 12 tests passed and TypeScript/build/compression passed; source runtime unchanged. Lint/browser E2E/AWS/model quality unverified.
- Evidence/results in `PROGRESS.md`.
