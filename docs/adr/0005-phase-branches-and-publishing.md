# ADR 0005 — Một phase một nhánh, kiểm thử trước push

- Ngày: 29/11/2026.
- Trạng thái: Accepted, theo yêu cầu trực tiếp của người dùng.
- Bổ sung ADR 0001 về Git; giữ nguyên giới hạn cloud.

## Bối cảnh và quyết định

Người dùng yêu cầu push sau mỗi phase, mỗi phase một nhánh và không có `codex` trong tên nhánh. Dùng `phase-<số>-<nội dung>`; commit Conventional Commits mô tả thay đổi. Đây là phê duyệt push các phase đã nghiệm thu, không cần xin lại. Không tạo tác giả hay co-author giả.

Phase 0 gồm audit/spec/ADR/roadmap. F01–F03 thuộc Phase 1, nên thay đổi runtime F01 không được lẫn vào commit Phase 0. Tạo các nhánh kế thừa để giữ dependencies khi main chưa được merge; ghi nhánh gốc và phạm vi mỗi phase trong PROGRESS. Không tự merge main hoặc force push.

## Nghiệm thu trước push

Đủ task/AC, logs kiểm chứng gắn đúng source snapshot, docs cập nhật, staged diff không có secrets hoặc phần việc của phase sau. Kiểm tra workflow để push không tự deploy AWS. Push thành công cần xác minh remote ref trùng commit local; lỗi quyền/auth/network phải báo chính xác.

## Tác động và rollback

Chỉ cập nhật Git, không cloud mutation. Quyền deploy/paid services vẫn cần test, chi phí và duyệt mới theo ADR0001. Sửa lỗi sau push bằng commit mới có nội dung rõ; không rewrite lịch sử hoặc xóa nhánh tự động. PR/merge theo thứ tự có thể được người dùng yêu cầu sau.
