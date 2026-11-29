# Phase8 — giao tiếp theo đơn ứng tuyển

Ngày29/11/2026, local. Nhánh `phase-8-application-communication`, base Phase7 `4429c42cc656bec83c74b48885aa8dd17cf23cc1` đã push/ref verified. P51a/P51b hoàn tất local; không merge main/deploy/AWS calls.

## Thay đổi và lý do

Thông báo chỉ trong ứng dụng. ATS và inbox cùng transaction để không mất event; no-op/replay không tạo thêm, mất response retry requestId cũ. Settings candidate-only/revision/CAS, default true; tắt không làm mất trạng thái hoặc thông báo cũ. Inbox100 mới nhất/page20, không HR note/rubric/CV key. [ADR0016](adr/0016-private-application-communication.md).

Conversation theo application, không nhắn ngoài scope. Owner candidate và HR có quyền job/company, kiểm tra lại mỗi request, guard membership khi ghi. Chunk20/1000tin, text2000ký tự/8000bytes; thread/chunk/dedupe atomic; cursor scoped, read receipt riêng account chỉ tăng. UI lazy load khi mở; làm mới chủ động, không email/WebSocket. Dùng tokens/font/CSS xanh hiện có, không sửa navigation hoặc layout danh sách2cột.

Files mới: backend/applications/communication.mjs, backend/tests/communication.test.mjs; frontend feature communication/api.ts/NotificationInbox.tsx/ApplicationConversation.tsx và styles/communication.css; ADR/report/evidence. Files sửa: API status/routes, candidate/recruiter/profile screens, package runtime list và tài liệu index/progress/data/API/security/changelog/ADR. Không xóa file hoặc thêm dependency.

## Bằng chứng

| Kiểm tra | Kết quả / nguồn |
|---|---|
| Targeted API/domain |4/4; [log](verification/2026-11-29-phase8-communication-test.txt); duplicate/concurrent send, cross-candidate/tenant/operator denial, settings CAS, opt-out race, pre-commit/lost-response retry, ring/cursor/chunk/receipt/capacity và membership revocation race |
| Checkpoint Node22.23.5 |67 pass/0 fail, lint/types/build; [log](verification/2026-11-29-phase8-check.txt) |
| Final check |67 pass/0fail, lint/types/build; [log](verification/2026-11-29-phase8-check-final.txt); [no-op transaction regression6/6](verification/2026-11-29-phase8-noop-regression.txt) sau cải thiện test observer |
| Source guard/offline package/foundation |Findings0;35 modules trùng source, packaged API import và226 links tại checkpoint; [guard](verification/2026-11-29-phase8-source-security.txt), [package](verification/2026-11-29-phase8-package.txt), [foundation](verification/2026-11-29-phase8-foundation.txt) |
| Manual browser |Synthetic DB riêng tại127.0.0.1:4182; candidate gửi, HR xem/trả lời/chuyển trạng thái có note private; candidate nhận thông báo không note, mark notification/message read; settings off giữ sau reload. Console error0. DOM width390/1280 không horizontal overflow; screenshot390 cho thấy chat đọc được |

Browser phát hiện link hồ sơ `#ho-so` sai route và mobile padding sát mép; đã sửa `#ho-so-ca-nhan`/padding14. Browser recheck bản build cuối nhìn đúng href và computed padding14px,390px không overflow; không claim kiểm tra mọi route. Locator radio không khớp semantic hiện tại checkbox, đổi sang control AX rồi thành công; không thay runtime vì locator sai. Không automated browser E2E/all-device/accessibility audit hoặc AWS runtime/usage test.

## Giới hạn, chi phí và rollback

Inbox ring rewrite tối đa100 items gây write amplification/contend theo account; message chunk rewrite20tin +dedupe ledger, không phải thiết kế chứng minh10k concurrency. Giới hạn1000 messages/đơn có UI rõ. Giữ messages chưa có purge/export theo chính sách cá nhân; cần quyết định trước production. Read state nghĩa chính account đã đánh dấu, không hứa đối phương đã đọc.

Không tạo usage AWS mới. Tài nguyên cloud cũ có thể còn phí. Không gọi estimate Phase6 là giá vận hành toàn bộ communication/DOCX mới; rollout cần đo item bytes, số transaction/request/read và duration thực, sau đó tính giá region. Không thêm service/IAM/index; cloud ConditionCheckItem/worker/operator gate vẫn tại CLOUD_READINESS.

Rollback code cũ bỏ qua keys mới, giữ records và reader/export tương thích; không xóa nội dung người dùng, không backfill lịch sử cũ. Phase tiếp: P60 cursor jobs/filter (cần access pattern/index design), P62 asset/cache đo equivalent trước/sau, P22b OCR benchmark/runtime/corpus. P70b chờ approval mới; P30–P33/P80 deferred ADR0010.
