# ADR 0014 — Quality gate local và đề xuất cloud tách biệt

- Ngày: 29/11/2026. Trạng thái: Accepted cho quality gate; cloud proposal chưa được duyệt.

Cập nhật30/11/2026: proposal tối thiểu được chủ dự án duyệt sau kiểm thử/chi phí và đã [rollout W62](../AWS_ROLLOUT_2026-11-30.md), gồm hai code Lambda và ConditionCheckItem trên đúng bảng. Không migration/service/index mới. Public canary/hash đạt; authenticated nghiệp vụ/worker cloud chưa nghiệm thu. Những gap còn lại bên dưới vẫn cần phạm vi, kiểm thử, chi phí và phê duyệt riêng. Phần29/11 giữ nguyên quyết định tại thời điểm đó.

## Quyết định

Thêm ESLint cho JavaScript/TypeScript, `check:types`, test/build, source guard và npm advisory audit. Không mass-format runtime. CI chạy trên nhánh phase/PR với Node22.23.5, lockfile, contents:read; không secrets, OIDC hoặc deploy. Production artifact vẫn prune dev dependencies.

Source guard chỉ phát hiện một số signature và đường dẫn nhạy cảm; không đọc file ignored, không in giá trị secret và không thay pentest/secret scanner đầy đủ. Audit không có advisory tại thời điểm chạy không chứng minh không có lỗ hổng. CI cần bằng chứng run remote riêng.

P70a có thể chuẩn bị proposal/rehearsal sau P41/P42/P50. P33 bị deferred theo ADR0010, không dùng điều này để giả nhận matching evaluation hoàn thành. P70b và mọi thay đổi AWS vẫn chờ duyệt mới. Không sửa template đang sử dụng trong phase này.

## Cloud gaps phát hiện khi đọc code

1. Transaction ConditionCheck trong luồng apply cần `dynamodb:ConditionCheckItem` trên table; template hiện thiếu. Put/Update trong transaction vẫn dùng PutItem/UpdateItem, không thêm quyền `TransactWriteItems` tưởng tượng.
2. Durable document worker chỉ khởi chạy ở local. Lambda API chưa truyền `documentProcessing`; stream worker cũ chỉ xử lý review application. Không bật producer Pending trên cloud khi chưa có consumer/reconciler.
3. Administrator bootstrap chỉ local; không đưa mật khẩu operator vào Lambda environment. Provisioning cloud cần quy trình riêng.

## Tác động, migration và rollback

Không đổi schema, IAM hoặc hạ tầng. Dependency mới chỉ dev; bỏ workflow/config/scripts và revert lockfile bằng commit được review nếu rollback, không xóa dữ liệu. Proposal cụ thể tại [CLOUD_READINESS.md](../CLOUD_READINESS.md). Chi phí là giả định theo bảng giá công khai, chưa có usage/Billing cloud.
