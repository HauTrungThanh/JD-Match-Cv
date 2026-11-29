# ADR 0002 — Refactor dần trên stack hiện có

- Ngày: 29/11/2026.
- Trạng thái: Accepted, hướng phát triển; module chưa tách xong xem roadmap.

## Bối cảnh

React/TypeScript/Vite và Node ESM đang hoạt động; local SQLite và AWS DynamoDB/S3 có cùng operations. `backend/api.mjs` còn gom nhiều nghiệp vụ. Reference dùng Python/MongoDB/Azure, chưa có lý do để chuyển stack.

## Quyết định

Giữ modular monolith với worker riêng. Tách domain pure functions có test trước, rồi application services và route adapters. Tái sử dụng store hiện có; chỉ mở rộng operation khi access pattern thực tế cần. Không tạo service/interface rỗng. Giữ CSS, navigation, public/private projections.

## Phương án khác / tác động

Viết lại FastAPI/MongoDB hoặc microservices làm tăng migration, IAM, vận hành và regression; chưa có benchmark biện minh. Shared JS domain + `.d.mts` dùng được cả Node và TypeScript mà không thêm build backend/dependency. Đổi import backend phải cập nhật gói Lambda local.

## Migration / rollback

Từng task bảo toàn schema/HTTP contract hoặc có migration riêng. Hoàn nguyên module/caller cùng nhau; không rollback database nếu chưa có schema change. Cloud không đổi trong phase này.
