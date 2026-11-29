# Local setup và cloud approval gate

Cloud hiện có [rollout W62 được duyệt30/11](AWS_ROLLOUT_2026-11-30.md): UPDATE_COMPLETE, code hai Lambda/hash/static và public canary đạt; authenticated CV/HR/worker chưa nghiệm thu. Không thêm service hoặc migration. Gate dưới đây tiếp tục áp dụng cho các thay đổi mới.

## Local development

Node.js >=22.13; repo root; `npm.cmd ci`, `npm.cmd test`, `npm.cmd run build`, `npm.cmd start`. App at `http://127.0.0.1:4174/`; binds loopback. Data/CVs local in ignored `.local/`. Demo: `npm.cmd run demo` on 4175; demo accounts/files/reset mail local. No AWS creds required for local mode. Do not inspect/access secret contents to produce docs.

Build/package tools may create ignored `dist/` and `.aws-build/`; these are local generated artifacts, not deployments. Commit local theo phase, push cần xác nhận riêng theo V2 mục13/21. Không merge main; phê duyệt AWS không cấp quyền push Git.

## No cloud mutation without new approval

### Operator local (Phase5)

`JD_OPERATOR_EMAIL`/`JD_OPERATOR_PASSWORD` là biến môi trường tùy chọn cho bootstrap Administrator mới; mật khẩu tối thiểu12 ký tự. Không commit giá trị hoặc dùng credentials AWS. `JD_OPERATOR_CV_READ=true` chỉ cấp quyền riêng lúc tạo mới, mặc định không có. Account email đã tồn tại role khác bị từ chối, không tự nâng quyền account cũ. Đăng nhập app vào `#quan-tri`; không demo Administrator. Thiết lập này chưa được kết nối provisioning cloud và không cấp quyền deploy.

Before any deploy/seed/backfill/IAM/template update or cloud load test, provide concrete review item:

1. Diff and service/resource list (create/update/delete), region/account/profile identity without secrets.
2. Local test/build/template/package evidence and rollback/recovery path.
3. Request mix, bytes, runtime/concurrency, duration and volume assumptions; current official per-region prices with source/date; distinguish formula estimate from actual Billing.
4. Stop condition/limits. Budget alarm is notification, not hard spending cap.
5. Wait for user approval of exact plan. Previous AWS approvals do not cover future mutations.

AWS SSO can be used by a configured local profile once user authorizes read-only inspection. Never ask for/send keys or print credential files/env. If AWS state is needed, use allowlisted `aws sts get-caller-identity --query Account --output text --profile <profile>` and read-only `cloudformation describe-stacks ...` with explicit region; don't dump all Lambda environment/config secrets. State the profile name supplied by user; don't guess it.

Even without running app computer, deployed DynamoDB data, S3 objects, log groups/alarms and ongoing requests can incur charges. Local-only work here creates no incremental AWS usage; it does not prove existing charges stop. See `DEPLOY-AWS.md` for historical provisioning guide, not permission to execute.

## Rollback and deployment boundary

Local code rollback must preserve user's current work; use reviewed inverse patch/revert without hard reset. Database migration must have dry-run, snapshot policy, idempotent checkpoints, dual-read, rollback proof. Cloud rollback can itself have downtime/cost and needs approval. Function URL may be public after deploy; don't publish a URL unless user requests.
