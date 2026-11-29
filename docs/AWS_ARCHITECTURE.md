# AWS architecture — template review, không phải live audit

Reviewed local `infra/template.yaml` at `46b4cdc` on 29/11/2026. Đây là nội dung IaC; stack hiện đang chạy và Billing chưa được kiểm tra ở phiên này.

Phạm vi rút gọn30/11/2026, services đã ghi nhận triển khai cũ và gaps chưa hoàn tất: [AWS_SERVICE_INVENTORY.md](AWS_SERVICE_INVENTORY.md). NLP chỉ dự kiến; không coi danh sách lựa chọn cloud bên dưới là yêu cầu triển khai toàn bộ.

## As-Is trong template

```mermaid
flowchart LR
  B[Browser / public Function URL] --> L[Node22 Lambda API 512MB / 30s]
  L --> D[DynamoDB on-demand, one table, scope + secondary GSI, TTL]
  L --> S[S3 private CV/logo, public access block, SSE-S3]
  D -. optional stream INSERT .-> M[Lambda event source mapping]
  M --> W[Worker Lambda 512MB / 60s, separate role]
  W --> S
  W --> D
  M -. max retry/age failure destination .-> Q[SQS metadata queue, 14d]
  CW[CloudWatch alarms] --- W
  CW --- Q
```

Function URL `AuthType:NONE`; application performs sessions/authz. x86_64 default but ARM64 parameter exists. API has table Get/Put/Update/Delete, index Query, scoped S3 and log perms. Worker gets narrow read/update/get-file permissions. DynamoDB transaction Put+Update are governed by item actions in current IAM; no standalone `dynamodb:TransactWriteItems` required. Source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis-iam.html

Optional Stream is KEYS_ONLY. Worker processes application INSERT with pending snapshot, bounded retry; SQS is Lambda event-source failure destination **not input work queue/DLQ redrive processor**. No configured SNS actions. CloudFront, API Gateway, VPC/NAT, Textract, Cognito, vector DB not present in template at baseline.

## Failure/scale boundaries

Function URL API/origin serves assets and API same function; public origin, cold starts/quota, image delivery and cache need measured design before popularity claim. Public images compiled variants local to app build and Function URL; current cache/bundle figures and single-asset observation are historical evidence in `PERFORMANCE-500.md`, not 500 concurrent simulation. DynamoDB GSI ALL and on-demand pay-per-request do not mean no cost. Lambda scale has account/region quotas and concurrency; bound/protect paid parsing routes. S3 stores, CloudWatch logs/alarms, DynamoDB items/GSI/stream and requests may cost even with computer off.

Async template lacks general SQS input queue for future OCR/JD/bulk work. Possible target: queue + worker + visibility/retry/DLQ + outbox/reconciler; compare with current stream before changing. More services add costs/ops; ADR0004 proposes, doesn't approve.

## Planned target, approval gates

- Static CDN only after cache policy correctly separates immutable assets from session/API/PII. Do not assume candidate/private PDF public cache.
- S3 presigned private uploads only after ownership/size/checksum/expiry and malware/parser flow; never public bucket.
- Queue, OCR, embeddings, alarm actions, custom domains, budgets all need regional prices/usage model and user's approval before cloud create/change.
- To scale: estimate request mix/read/write bytes/parser fan-out, concurrency duration/memory, GSI item sizes, upload/download bytes and cache hit; run bounded non-PII load only after explicit approval. Formula estimate != Billing invoice. Cloud CUR/Cost Explorer may lag/shared resources.

## Verify on AWS when explicitly authorized

Use chosen SSO profile; commands must not print secrets/environment values. Check caller identity, stack outputs/status and CloudFormation drift with read-only AWS CLI, then logs/metrics/usage. Do not run deployment, seed or test writes under "read-only" pretext. Record region/date/query/window, filter shared service baseline. Compare Billing actual only after refresh. Full action/cost gate in `DEPLOYMENT_GUIDE.md`.
