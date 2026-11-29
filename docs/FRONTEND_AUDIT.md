# Frontend audit — Intermediate V2

Ngày30/11/2026, Asia/Ho_Chi_Minh. Audit source trước chỉnh frontend; browser observations và evidence bổ sung sau khi chạy. Yêu cầu chủ: [INTERMEDIATE_SPEC_V2](INTERMEDIATE_SPEC_V2.md), mục6 và22. Không redesign, không tạo UI cho API chưa có.

## 1. Kỹ năng và nguồn thiết kế

| Skill/reference | Nội dung đã đọc | Áp dụng / thành phần | Kiểm chứng và giới hạn |
|---|---|---|---|
| `frontend-design` cài tại `C:/Users/ADMIN/.codex/skills/frontend-design/SKILL.md` | Hierarchy, typography, line length, motion tiết chế, focus/reduced motion, ưu tiên brief thực tế | Giữ màu xanh/token hiện có; state rõ cho API và form; không thay layout vì mặc định của skill | Đã đọc nội dung; hash tại DESIGN_SYSTEM. Chưa phải accessibility audit toàn bộ |
| `D:/frontend_exp/style.css` do người dùng cung cấp | Ảnh full screen, form bên phải, backdrop blur, underline hover, floating label, icon scale; kích thước cố định | Auth/Home và CSS transitions; giữ bản gốc, không import reset/font/màu lỗi sang ứng dụng | Đã đọc thật. CSS gốc không có tokens/breakpoints/focus/reduced-motion; không được tuyên bố có |
| Taste Skill từ lịch sử yêu cầu | Chỉ tìm thấy link tham chiếu trong `docs/DESIGN.md`; không thấy file SKILL tương ứng trong phạm vi skills/workspace đã rà | Chưa tuyên bố đã áp dụng nội dung chưa đọc | NOT VERIFIED ở audit này; không tự suy đoán nguyên tắc từ tên skill |
| `docs/DESIGN.md` và `frontend/src/styles/*` | React + CSS xanh, Bricolage Grotesque/Source Sans3, focus, full-screen photo | Tái sử dụng TopBar, CompanyLogo, buttons và panels đang có | KEEP, đồng bộ docs token path sai cũ |

Nguồn gốc và phân tích tokens chi tiết: [DESIGN_SYSTEM](DESIGN_SYSTEM.md). Thứ tự ưu tiên: nghiệp vụ V2 → yêu cầu UI người dùng → tinh thần CSS tham chiếu → skill → component hiện có. Yêu cầu xanh và các chỉnh sửa auth trước đây vẫn có hiệu lực.

## 2. Component/API inventory và nghiệp vụ

| Trang/component | API và nguồn dữ liệu | Đã có / giới hạn | Phân loại, ưu tiên |
|---|---|---|---|
| HomePage | Dữ liệu giới thiệu tĩnh; phiên qua `/api/session` | Full-screen ảnh riêng, chuyển section CSS; không coi nội dung giới thiệu là metric thật | KEEP; rà ảnh/font/network P1 |
| JobCatalogue/JobFilters/JobCard | `/api/jobs/mode`, `/search`, `/facets`; fallback array cho AWS | Debounce/abort, cursor local, desktop2cột/5hàng; badge giữ `Kinh nghiệm: Không yêu cầu`, thời gian từ publishedAt | KEEP; cloud cursor cần index P0 trước rollout |
| CandidateWorkspace detail | `/api/jobs/:id`, application snapshot | Deadline cùng hàng tên công ty, ngày đăng trong thông tin chung, guest phải login mới apply; CV version chọn được | KEEP; test dài/mobile và expired/closed |
| CompanyDirectory/CompanyDetail | `/api/companies`, toàn bộ `/api/jobs` | Logo/thông tin doanh nghiệp và jobs; đọc toàn bộ catalogue | REFACTOR P1 sau backend pagination |
| AuthPage/PasswordRecovery/HrInvitePage | `/api/auth/*`, `/api/company-invites/*` | Register candidate, demo opt-in, remember/reset, HR invitation; email thật cần config provider | KEEP; network failure/timeout cần FIX |
| ProfilePage/CvLibrary/ParsedCvDetails | `/api/profile*`, `/api/cvs/*` | Profile private, PDF/DOCX versions, processing/evidence/error; recommendations legacy opt-in | KEEP; matching mới chưa có API/report V2 |
| CandidateApplications/communication | `/api/applications`, notification/thread APIs | Status4bước một chiều, JD snapshot, private inbox/chat đã hoạt động local | KEEP; rút đơn/7status cần migration riêng |
| RecruitingDashboard/PostJobForm | `/api/admin/jobs`, drafts/companies/applications | JD confirmation, private rubric, job lifecycle, HR members/logo/profile; HR API có tên admin nhưng không phải operator | KEEP; fields V2 và matching contract COMPLETE sau audit |
| AdministratorDashboard | `/api/administrator/access`, `/processing`, `/audit`, private CV permission | Metadata/audit thật; không có user moderation/job moderation/account disable APIs | COMPLETE P0 trong task riêng; không tạo nút giả |
| Matching V2 pages | Chưa có MatchingRun/Result API riêng | Rubric/evidence private cũ khác4components V2; DOCX manual/unscored | DEFER implementation đến thiết kế Phase4; không hardcode50/25/15/10 vào UI |

## 3. Vấn đề đồng bộ và sửa an toàn

1. `frontend/src/shared/api.ts` dùng fetch không có giới hạn thời gian; promise treo có thể giữ loading/pending mãi. FIX nhỏ: timeout cho fetch+JSON body, giữ AbortSignal khi đổi trang, báo lỗi tiếng Việt, không tự retry request ghi.
2. JSON không hợp lệ hiện bị đổi thành null; `/session` có thể hiểu nhầm thành đã logout. FIX cùng contract request; JSON null hợp lệ vẫn giữ nguyên.
3. CI chỉ bắt `phase-*`, chưa bắt nhánh `intermediate/**`. FIX non-deploy filter, không thêm AWS secrets/deploy.
4. ATS4→7 và `Ended`→Hired/Rejected không thể suy ra an toàn. Giữ stored enum; chỉ đổi sau mapping/backup/rollback và xác nhận.
5. Operator hiện chỉ metadata/audit, chưa đủ user/job moderation V2; không gọi toàn bộ Admin hoàn tất.
6. CSS đã có focus và reduced-motion; còn màu/spacing rải rác, form/table styles lặp. REFACTOR theo task sau screenshot, không mass-format/redesign trong audit.
7. `docs/DESIGN.md` nhắc `src/tokens.css` cũ; path đúng `frontend/src/styles/tokens.css`. README còn câu PDF-only/DOCX chưa hỗ trợ đã lỗi thời.
8. Ảnh HR mobile lộ nhóm nút header bị cắt mặc dù root không overflow. FIX tại `public.css`: header xếp dọc dưới730px, nhóm nút full-width/wrap từ trái; bỏ canh phải ở460px. Đã đối chiếu5nút ở320/390/768/1280, có ảnh trước/sau và DOM rects. Desktop/navigation giữ nguyên.

## 4. UX/accessibility/responsive acceptance

- Giữ2cột desktop,5hàng tối đa; mobile1cột. Không overflow với job/company dài.
- Check guest/jobs/detail/login, CV processing/manual/error, ownership, expired/closed và duplicate application.
- API/network/invalid JSON có thông báo, không thay dữ liệu thật bằng mock; abort điều hướng không hiện lỗi giả.
- Tái dùng focus-visible/semantic labels/reduced-motion. Chưa có chứng nhận WCAG/contrast toàn trang hoặc automated E2E.
- Before/After screenshots chỉ chứng minh ngày thu hiện tại. Không gán về12tuần trước.

## 5. Kết quả thực thi

Baseline trước chỉnh:70 tests/lint/types/build đạt, log `verification/2026-11-30-intermediate-v2-baseline-check.txt`. Sau sửa75tests/lint/types/build đạt, log cuối `verification/2026-11-30-intermediate-v2-check-final.txt`. Browser mẫu desktop1280/tablet768/mobile390 kiểm tra jobs/detail/auth/candidate empty/HR empty;8observations ban đầu, console0. Kiểm tra root overflow bỏ sót lỗi clipping trong header HR, đã phát hiện bằng ảnh và sửa tối thiểu. [DOM sau sửa](verification/2026-11-30-intermediate-v2-browser-after.json) và [ảnh HR mobile sau](verification/2026-11-30-v2-hr-mobile-after.jpg) xác nhận cả5nút nằm trong viewport ở320/390/768/1280; console0. Auth quay lại đúng job sau demo login; CV upload E2E không chạy lại trong browser đợt này. Kết quả và persistence nằm trong [SYSTEM_AUDIT](SYSTEM_AUDIT.md); những mục chưa chạy giữ NOT VERIFIED.
