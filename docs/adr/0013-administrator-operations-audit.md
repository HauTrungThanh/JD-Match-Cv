# ADR 0013 — Administrator vận hành và audit riêng

- Ngày: 29/11/2026. Trạng thái: Accepted cho local; chưa rollout cloud.

## Quyết định

Role `administrator` khác `recruiter`; `/api/admin/*` giữ nguyên phạm vi HR. `/api/administrator/*` deny-by-default, chỉ cho administrator đọc metadata tác vụ và audit có phân trang. Không trả CV text, file keys, source hash, lease token, email, tên file gốc hay kết quả parser trong màn hình vận hành. Không có API tự cấp role/quyền.

Tài khoản operator chỉ được tạo mới bằng bootstrap local do chủ máy cấu hình `JD_OPERATOR_EMAIL`, `JD_OPERATOR_PASSWORD`; không mặc định, không ghi credentials ra log. Email đã có role khác bị từ chối; không tự nâng quyền account cũ. Quyền đọc CV không tự gắn với role. Bootstrap có thể cấp `cv:read` khi `JD_OPERATOR_CV_READ=true`; thay cờ không sửa account hiện hữu.

Truy cập CV cần permission nói trên, ID phiên bản và reason enum `support-request`/`security-investigation`. Trước khi trả bất kỳ byte CV nào, phải ghi audit `cv.access-requested` thành công; audit lỗi thì fail closed. Audit ghi actor ID/role, action, resource type/ID và UTC time, không nhận nội dung tự do, thông tin hồ sơ hoặc secrets. Không cung cấp API sửa/xóa audit. Retention audit 90 ngày bằng expires/TTL và query-time filtering; TTL dọn vật lý có độ trễ.

## Paging, security và giới hạn

Metadata/audit tối đa100 record/request, default25; cursor validation bound và scope cố định server. SQLite page theo key; DynamoDB dùng LastEvaluatedKey, GSI eventual, thứ tự khác nhau và không khẳng định snapshot nhất quán giữa pages. Không có audit database bất biến chống operator DB sửa trực tiếp; retention/purge cho cloud cần review trước triển khai.

Không thêm dịch vụ/dependency/IAM. Thêm adapter Query page/offline contract test, không gọi AWS. Nhánh rollout phải kiểm tra ConditionCheckItem IAM cho transaction submission mới và TTL/index permissions trước cloud. Rollback giữ role/audit đã tạo; dừng cấp operator, quay code trước mà không xóa tài khoản hoặc CV. Chi phí usage chưa đo, không deploy trong phase này.
