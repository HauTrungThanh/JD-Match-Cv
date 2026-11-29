# JD Match CV — quy tắc tiếp tục phát triển

## Đọc trước khi sửa

0. Đọc `docs/INTERMEDIATE_SPEC_V2.md`, `docs/PROJECT_SCOPE.md`, `docs/ROADMAP.md`, `docs/SYSTEM_AUDIT.md`, ADR0019 và ADR0021. V2 là phạm vi nghiệm thu hiện tại; PROJECT_SPEC giữ Master/Future. Người dùng duyệt cập nhật main ngày30/11/2026 để bàn giao; Basic `46b4cdc` giữ tại `backup/basic-before-intermediate`, không sửa nhánh backup.
1. Đọc `docs/README.md`, `docs/PROJECT_SPEC.md` (gồm phụ lục 27), `docs/PROGRESS.md`.
2. Đọc `docs/REFACTORING_PLAN.md`, `docs/adr/README.md` và ADR liên quan, `docs/CHANGELOG.md`.
3. Đọc tài liệu kiến trúc, data model, API và module liên quan; kiểm tra code thực tế cùng `git status --short`.
4. Chọn task nhỏ có acceptance criteria. Tích hợp, kiểm thử và cập nhật bằng chứng trước task tiếp theo.

## Giới hạn bắt buộc

- Chỉ làm local. Không deploy, seed/backfill cloud, chạy load test cloud, đổi IAM hay tài nguyên AWS nếu chưa trình kết quả kiểm thử, tài nguyên/chi phí có thể phát sinh và được người dùng duyệt lại.
- Không dùng phê duyệt AWS cũ để vượt giới hạn mới. Push Git theo quy trình phase bên dưới không cấp quyền deploy AWS.
- Không đọc/in credentials, `.env`, AWS cache hoặc CV cá nhân để làm tài liệu. Không đưa secrets/PII vào log, test fixtures hay Git.
- Không reset hard, force push, xóa database/branch hoặc ghi đè thay đổi của người dùng.
- Giữ React/TypeScript/CSS xanh lá, navigation, responsive và luồng đang chạy. Không đổi stack/cloud chỉ để giống repo tham chiếu.
- `api/admin/*` hiện là API recruiter, chưa phải role Administrator. Không gán quyền toàn cục cho HR.
- Tiêu chí nội bộ chỉ dành HR có quyền trên công ty/tin; giải thích cho ứng viên chỉ dùng JD công khai.
- Recommendation phải opt-in; thiếu dữ liệu không đồng nghĩa không có năng lực. Không tự động tuyển/loại dựa vào điểm.
- Thay đổi schema/workflow cần ADR và migration/rollback. ATS bốn trạng thái hiện tại giữ nguyên đến task migration riêng.
- Không copy source tham chiếu chưa rõ giấy phép. Không chạy hoặc kiểm thử xâm nhập hệ thống tham chiếu.

## Nguồn sự thật

`docs/README.md` chỉ rõ chủ sở hữu từng loại thông tin. Spec là yêu cầu; code và kết quả chạy là bằng chứng trạng thái. Khi lệch nhau, ghi gap, không đổi yêu cầu để khớp code. Task chỉ VERIFIED khi có bằng chứng cụ thể; planned/experimental không được ghi như đã triển khai.

## Kiểm thử local

Node.js >=22.13. `npm.cmd run check` chạy lint, TypeScript, test và build; `npm.cmd run check:security` là source guard giới hạn. CI non-deploy tại `.github/workflows/local-quality.yml`; kết quả remote phải xác minh riêng. Test dùng thư mục tạm, dữ liệu giả. Kiểm tra packaging local khi thêm import backend/shared. Không dùng runtime local thay Lambda metrics hoặc chi phí AWS.

## Git theo phase — người dùng duyệt ngày 29/11/2026

V2 ngày30/11 bổ sung: các remote mutations (push/đổi remote/release), kiến trúc lớn, migration/xóa dữ liệu và AWS changes cần xác nhận theo mục13/21. Không tự dùng quy trình lịch sử để vượt cổng mới. Nhánh audit `intermediate/phase-0-reconciliation`; giữ lịch sử các nhánh cũ, không thêm phase tổng thể ngoài0–7. Báo cáo checkpoint/commit trước khi đề nghị duyệt push.

- Mỗi phase một nhánh, tên mô tả như `phase-0-system-audit`, `phase-1-business-rules`; không thêm `codex` vào tên nhánh.
- Hoàn thành toàn bộ task và acceptance criteria của phase, kiểm thử local, cập nhật progress/changelog rồi commit tại local. Quy trình cũ từng cho phép push từng phase; V2 hiện yêu cầu xác nhận remote mutation trước push.
- Commit mô tả đúng thay đổi, ví dụ `docs(architecture): document system audit and phase roadmap`; không thêm tác giả/co-author giả.
- Giữ thay đổi của phase tiếp theo khỏi commit phase hiện tại. Kiểm tra staged diff và các workflow deploy trước push; không commit secrets/CV thật.
- Main chỉ cập nhật khi người dùng yêu cầu trực tiếp; lần bàn giao30/11/2026 được duyệt theo ADR0021. Không force push hoặc sửa backup Basic. Các lần push/main sau vẫn cần yêu cầu/phê duyệt mới. Phase tiếp theo kế thừa phase đã hoàn thành và ghi base branch rõ trong PROGRESS.
- Nếu không push được vì quyền/network/auth, giữ commit local, báo lỗi chính xác; không báo đã push.
