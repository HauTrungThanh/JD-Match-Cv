# ADR 0001 — Local-only và duy trì context

- Ngày: 29/11/2026.
- Trạng thái: Accepted, theo yêu cầu trực tiếp của người dùng.

## Bối cảnh

Master Prompt là đặc tả dài hạn. Hệ thống đã có chức năng và tài nguyên AWS từ trước; triển khai hàng loạt làm tăng nguy cơ regression và chi phí.

## Quyết định

Lưu nguyên văn spec và phụ lục 27; map nguồn chủ trong docs/README; ghi tiến độ/evidence/ADR/changelog. Chỉ chỉnh và kiểm thử local trong phase hiện tại. Mỗi lần đổi AWS cần trình thay đổi cụ thể, kiểm thử local, dự toán theo region và điều kiện dừng rồi xin duyệt mới.

## Tác động và phương án khác

Không dùng phê duyệt cloud cũ. Không tự động đẩy main/CI deploy. Local test không tạo usage AWS mới; hạ tầng đã tồn tại vẫn có thể phát sinh phí lưu trữ, alarm và traffic. Không cam kết hóa đơn bằng 0. Triển khai ngay lên AWS bị loại vì trái giới hạn hiện tại.

## Migration / rollback

Không đổi database/API/cloud. Có thể hoàn nguyên riêng tài liệu bằng diff thông thường nếu người dùng yêu cầu; không tác động dữ liệu.
