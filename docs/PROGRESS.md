# Tiến độ — nguồn chủ

## Mốc bàn giao main — người dùng duyệt30/11/2026

Người dùng yêu cầu push đầy đủ vào main để gửi code cho bạn. [ADR0021](adr/0021-main-handoff-checkpoint.md) thay giới hạn main bất biến cho lần bàn giao này: giữ Basic tại `backup/basic-before-intermediate@46b4cdc`, main nhận lịch sử Intermediate cùng R54/R55 (`74afb4c`). Không force push, không deploy hoặc nghiệm thu toàn bộ Phase0–7. README thêm clone/chạy demo không cần AWS; CI non-deploy theo dõi main. Kiểm tra local gần nhất77tests/lint/types/build và source guard đạt; Git remote refs phải được đối chiếu sau push. Các dòng “chưa push/main giữ nguyên” phía dưới là trạng thái lịch sử tại thời điểm từng task.

## Task R55 — thông báo đầu hồ sơ và giao diện sáng/tối, 30/11/2026

Nhánh `intermediate/phase-5-recruitment-ui`, tiếp nối R54. VERIFIED local: chuyển NotificationPreferences trước nội dung hồ sơ/CV; TopBar thêm nút sáng/tối lưu localStorage, mặc định theo máy khi chưa chọn. Token CSS tối cho nền/chữ/nút/viền/native controls và thẻ đăng nhập, giữ thương hiệu/ảnh/logo.

Node22.23.5 lint/types/77tests/build đạt; thêm kiểm tra bootstrap với7trường hợp stored/system/invalid/blocked storage. Browser xác minh dark reload/navigation, keyboard light toggle, profile view/edit, login, jobs và HR; bounds320/417/768/1656CSSpx không tràn. Asset theme.js200/no-cache/CSP giữ nguyên. [Báo cáo](verification/2026-11-30-r55-ui.md), [log](verification/2026-11-30-r55-check.txt). Local preview4175 đã khởi động lại; chưa push/deploy/AWS calls/main, không nghiệm thu toàn bộ Phase5.

## Task R54 — CV và gợi ý nằm ngoài phần sửa thông tin, 30/11/2026

Nhánh `intermediate/phase-5-recruitment-ui`. Yêu cầu mới điều chỉnh UX R53: ứng viên quản lý CV/gợi ý ngay ở chế độ xem; HR chỉ xem thông tin nghề nghiệp tại trang hồ sơ. Chỉ local; chưa push/deploy.

- R54 VERIFIED local: giữ form cá nhân/nghề nghiệp trong cột thông tin; thư viện CV và công tắc/gợi ý là mục riêng, hiển thị cả khi xem/sửa. Công tắc dùng dữ liệu đã lưu, không gửi bản nháp; form lưu giữ thiết lập gợi ý hiện tại. Có trạng thái đang tải/lỗi/thiếu CV/tắt/chưa có kết quả.
- Trang hồ sơ HR bỏ khối tải CV; link CV gốc theo đơn vẫn ở quản lý tuyển dụng. Không sửa API/quyền/schema/dependency/hạ tầng. HR không thấy thư viện hoặc cài đặt của ứng viên.
- Node22.23.5 lint/types/76tests/build đạt; bổ sung assertion API bật/tắt không đổi hồ sơ nghề nghiệp/thư viện. Browser dữ liệu giả1280/768/375: xem/sửa, toggle với draft, hủy/reload, gợi ý, HR info-only và link CV theo đơn; không tràn ngang, console0error/warn. [Báo cáo](verification/2026-11-30-r54-ui.md), [log](verification/2026-11-30-r54-check.txt). Không nghiệm thu toàn bộ Phase5 hoặc cloud.

## W60–W62 / cập nhật AWS đã duyệt, 30/11/2026

Nhánh `intermediate/phase-6-aws-rollout`, base `intermediate/phase-5-recruitment-ui@5f3bf15`. Người dùng đã duyệt kế hoạch cụ thể sau kiểm thử và dự toán. Đã cập nhật cloud theo W62 dưới; các phần ngoài phạm vi vẫn cần phê duyệt riêng.

- W60 VERIFIED preparation: mở `aws login` theo yêu cầu mới, phiên trình duyệt xác thực CLI thành công; STS/live inventory đọc được. Stack UPDATE_COMPLETE/API+worker Active/mapping Enabled/54tin; không mutation hạ tầng. Free Tier chỉ account-wide, chưa đo Billing. Baseline/template/IAM và ZIP rollback khớp hai code hashes đã lưu, PITR hiện disabled.
- W61 VERIFIED local: thêm `dynamodb:ConditionCheckItem` đúng table API role theo ADR0014, apply cloud tại W62. Node22.23.5 lint/types/76tests/build, source guard, SAM validate --lint exit0 và package/import/hash36modules đạt. Không thêm service/index/document worker cloud, migration/seed/backfill. Parser vẫn synchronous trong Lambda, AWS catalogue legacy.
- W62 VERIFIED rollout/public canary: người dùng duyệt phạm vi/chi phí; change set `rollout-2026-11-30-f496829` chỉ3Modify/no replacement, processed diff chỉ2Code.S3Key+1IAM action. Stack UPDATE_COMPLETE, hai SHA khớp gói23.499.151bytes;16canary checks đạt+2statusGET=18/20requests, không ghi dữ liệu. [Biên bản](AWS_ROLLOUT_2026-11-30.md).16REPORT ghép request IDs đo1.245ms billed/0,6225GB-s, giá riêng Lambda khoảng0,000013575USD trước ưu đãi; không Billing/toàn bộ rollout. Dự toán trước chạy0,0083USD/dự phòng0,05USD không hard cap. Authenticated CV/HR/worker end-to-end chưa kiểm chứng; document worker/cursor AWS/admin provisioning còn thiếu. Không nghiệm thu toàn bộ Phase6. Main giữ nguyên, không push.

## Task R53 — tổng trang và chế độ xem hồ sơ, 30/11/2026

Nhánh `intermediate/phase-5-recruitment-ui`, base checkpoint R52 `0dde24b`. [ADR0020](adr/0020-numbered-pages-and-profile-views.md). Chỉ local, không push/deploy/main.

- R53a (VERIFIED local API/build): 3 targeted tests đạt, lint và TypeScript/build đạt Node22.23.5; tổng/filter/trang cuối/invalid/TTL kiểm tra. Giữ API cursor/cloud legacy; browser nghiệm thu ở R53c.
- R53b (VERIFIED local): candidate/HR dùng chung ProfessionalProfileView; ứng viên mặc định xem, nút sửa/hủy/lưu, thư viện/cài đặt riêng. HR chỉ application-scoped read-only và CV đã nộp; test owner/member/other HR/revocation/guest/candidate/operator, allowlist và CV pin đạt.
- R53c (VERIFIED local UI/regression):76tests/0fail, lint/types/build Node22.23.5; browser synthetic1280/768/375 xem/sửa/hủy/lưu/reload, HR view/name link/keyboard return, denied candidate route, last page/filter và smoke4175. Sửa clipping tên tài khoản ở tablet; lint/types/build chạy lại sau CSS đạt. [Report](verification/2026-11-30-r53-ui.md), [log](verification/2026-11-30-r53-check.txt), [DOM observations](verification/2026-11-30-r53-browser.json). Package/source guard ghi trong report. Không full automated browser E2E/WCAG/cloud benchmark; không coi toàn bộ Phase5 hoàn tất.

## Task giao diện R52 — 30/11/2026

Nhánh `intermediate/phase-5-recruitment-ui`, base audit `236f6f5`. Người dùng ưu tiên task giao diện nhỏ thuộc Phase5; không coi các Phase1–4 hoặc toàn bộ Phase5 đã hoàn thành. Local-only, main và AWS giữ nguyên; chưa push.

- R52a (VERIFIED local): mỗi đơn thành thẻ riêng, cách 20px; nút trao đổi gọn bên phải, nội dung tối đa 760px, tăng khoảng cách tin nhắn. Browser synthetic kiểm tra mở/đóng, hiển thị/gửi tin và desktop/mobile; quyền/receipt/dedupe được suite hiện có kiểm tra.
- R52b (VERIFIED local): mỗi CV một thẻ, nhóm tên/default, loại tệp/phiên bản/ngày, trạng thái và thao tác. Đổi tên thu gọn, lịch sử/phân tích mở khi cần. Browser kiểm tra ba CV PDF/DOCX, hai phiên bản, rename qua API, đổi/default khôi phục, tên dài trên mobile; không đổi quyền file hay contract.
- R52c (VERIFIED local): tìm vị trí theo từ khóa không dấu và lọc công ty, đếm kết quả/xóa lọc/empty state; giữ tin đang xem đến khi chọn tin khác. Browser kiểm tra 54→2→0 tin và demo shortcut tại4175. Bổ sung auth regression: HR thật chỉ thấy tin được cấp quyền trên server thường lẫn demo; đơn công ty khác404, demo không thấy công ty HR thật.
- R52d (VERIFIED local): `npm.cmd run check` đạt75tests/0fail, lint/types/build; chạy lại Node22.23.5 đạt. Browser375/768/1280, dữ liệu giả, console0errors/warnings ở phiên fixture; không fullE2E/WCAG/cloud test. [Báo cáo và hiện trạng](verification/2026-11-30-r52-ui.md), [log Node22](verification/2026-11-30-r52-check-node22.txt), [DOM observations](verification/2026-11-30-r52-browser.json). Hạ tầng đối chiếu template và biên bản29/11, không AWS calls/deploy/remote mutation.

Chỉ R52a–d hoàn tất; không nghiệm thu toàn bộ Phase5. Không đổi schema, API routes, ATS, dependency hoặc IAM. Main giữ `46b4cdc`; nhánh local nêu trên, chưa push.

## Intermediate V2 — hiện tại30/11/2026

Nhánh `intermediate/phase-0-reconciliation`, base `287ba942372ceab6e855f1e2e4f2c73fc5936687`. Người dùng xác nhận main là Basic backup; local và read-only remote main cùng`46b4cdc`. Không merge main. [PROJECT_SCOPE](PROJECT_SCOPE.md), [ROADMAP0–7](ROADMAP.md), [SYSTEM_AUDIT](SYSTEM_AUDIT.md), [ADR0019](adr/0019-intermediate-v2-reconciliation.md) là context hiện hành. Các mốc/nhãn deferred/phase numbers cũ phía dưới giữ lịch sử, không thay phạm vi V2.

| Task V2 | Trạng thái | Bằng chứng / giới hạn |
|---|---|---|
| A00 Git/backup/checkpoint | VERIFIED local + remote main read | Main SHA xác minh; Git bundle11.465.393bytes và9doc hashes khớp; không reset/merge/xóa |
| A01 audit/reconciliation/database/frontend/AWS | VERIFIED local audit | Matrix và proposals;4process persistence; frontend skill/CSS nguồn thật; AWS chỉ code/record29/11, live NOT VERIFIED |
| A02 stability fixes | VERIFIED local | JSON timeout35s/body/abort/no write retry/malformed JSON;5HTTP tests; header HR mobile hết cắt nút, bounds4viewport; full75tests/lint/types/build sau CSS đạt; raw file download ngoài scope |
| A03 evidence/worklog framework | VERIFIED artifacts | Browser8observations và4viewport HR sau sửa/console0/ảnh trước-sau;12topic/calendar/evidence labels; không bịa tuần1–9 hoặc hoàn thành tuần tương lai |
| S10/S11 scope/database direction | DOCUMENTED | Basic/Intermediate/Master/P0/P1/P2; giữ SQLite local/DynamoDB cloud, chưa migration dữ liệu |
| S12/D20/M40/R50 new contracts/engine/ATS | PROPOSED / TODO | V2 rule matching target; typedfields/results/admin/withdrawal/7status chưa triển khai hoặc phê duyệt migration |
| W60–62 cloud | AWAITING NEW APPROVAL | Không AWS calls/deploy/IAM/index/backfill/load test trong audit; phải cost/test/approval |

Phase0 hoàn thành phạm vi local; checkpoint Git tại nhánh `intermediate/phase-0-reconciliation`, đối chiếu commit mới nhất của nhánh khi review. Chưa push; remote mutation chờ xác nhận theo mục13/21 V2. Phase1–7 chưa được coi hoàn tất. Log và screenshots ở báo cáo audit; các module advanced đang hoạt động được giữ.

## Lịch sử điều chỉnh phạm vi trước V2 — 30/11/2026

Người dùng đưa NLP/matching nâng cao vào mục dự kiến vì hạn thời gian, rút AWS về tác vụ liên quan trực tiếp. [ADR0018](adr/0018-delivery-scope-and-aws-service-inventory.md), [danh sách services/gaps](AWS_SERVICE_INVENTORY.md). Roadmap tổng thể vẫn Phase0–7; số phase/nhánh lớn hơn trong các báo cáo bên dưới là lịch sử chia task kỹ thuật, không phải mở rộng yêu cầu. Giữ nguyên evidence và nhánh Git đã push. Nhánh checkout hiện tại `phase-10-static-delivery-readiness` chỉ kế thừa Phase9 cộng tài liệu phạm vi; P62 chưa hoàn thành. Không có kiểm chứng live hoặc thay đổi AWS mới.

Cập nhật 30/11/2026, Asia/Ho_Chi_Minh. Phát triển/kiểm thử local, push từng phase sau nghiệm thu theo ADR0005. Chưa gọi AWS account hoặc deploy trong đợt refactor. Nhánh checkout: `phase-10-static-delivery-readiness`, kế thừa `phase-9-cursor-job-search@287ba942372ceab6e855f1e2e4f2c73fc5936687`; chỉ thêm tài liệu phạm vi, không nghiệm thu phase mới.

Phase7 đã push, remote ref xác minh `4429c42cc656bec83c74b48885aa8dd17cf23cc1`. Không merge main.
Phase8 đã push, remote ref xác minh `049bc47c77478fe733e5329ac1a6ddd470783243`. Không merge main.

Phase 0 đã push và xác minh remote ref trùng `f4aa64c029def8251abdafee01ec60c7d3411a89`. Phase 1 đã push và xác minh remote ref trùng `9cb5ba6da4983c4e9ed3cac714a10e050d9f6239`. Phase2 đã push và xác minh remote ref `ac300408cf7c19a7c62ebfbcde38945914a27085`. Phase3 đã push và xác minh remote ref `b5744c8bebb451f940341920730f7ce15de86554`. Main vẫn `46b4cdc364d4c6ca5a45c35833592233874ee34b`, chưa merge.

## Trạng thái task

| Task | Trạng thái | Bằng chứng / giới hạn |
|---|---|---|
| P00 | VERIFIED + PUSHED | Nhánh phase-0-system-audit, commit f4aa64c; source snapshot12 test/build pass, docs-only commit; runtime reference/cloud không kiểm thử |
| F01 | VERIFIED (local) | 17 test pass/0 fail, types/build pass, gói local đủ import và khớp source; xem logs bên dưới |
| F02 | VERIFIED (local) |20 tests pass; [F02 log](verification/2026-11-29-f02-test.txt); types/build pass; cutoff/upload race, cleanup, recommendations và private projection checked |
| F03 | VERIFIED (local) |24 test pass, TypeScript/build pass; private API parity/manual/pending/privacy và package imports verified |
| P10 | VERIFIED (local) |26 test pass, types/build pass; additive legacy planner dry-run/idempotence/rollback, SQLite atomic failure, DynamoDB command contract offline; ADR0008 |
| P20 | VERIFIED (local) |28 tests ở milestone; final36 tests; library CRUD/default/immutable versions, owner denial, stale/concurrent CAS/file cleanup và submitted PDF pin. Manual browser candidate flow đạt, xem PHASE_2_REPORT |
| P21 | VERIFIED (local) |32 test pass/types/build pass; structured vi/en fixtures, real synthetic Vietnamese Unicode PDF extraction, page bound, private parsed projection; heuristic chưa có accuracy benchmark |
| P23 | VERIFIED (local) |34 tests + build; source text/PDF/private Draft/CAS/confirmation/replay, publish transaction racing edit, manual browser checked |
| P24 | VERIFIED (local) |38 tests + types/build; catalog aliases/boundary/ambiguous/exact evidence/catalog extension; logs p24-test-verified và p24-build. Không reparse dữ liệu cũ |
| P25a | VERIFIED (local) |40-test milestone: dedupe/CAS lease/fencing/backoff/terminal limits/atomic completion; [policy log](verification/2026-11-29-p25-policy-test.txt) |
| P25b | VERIFIED (local) |Final47 tests + browser: CV/JD producer, pending private API, worker thread timeout, restart after crash, stale outputs, DB conflict cleanup, commit-response loss, atomic JD suggestions; see Phase3 report/log |
| P30a–P33b | DEFERRED | Không triển khai hệ thống chấm điểm/xếp hạng độ phù hợp ứng viên; xem ADR0010. Không đo accuracy hay tạo nhãn giả |
| P40a | VERIFIED (local) | Planner additive, trạng thái kết thúc mơ hồ không backfill; dry-run/idempotence/rollback trong [ATS tests](verification/2026-11-29-phase5-ats-test.txt) |
| P40b | VERIFIED (local) | Scoped private history/note, CAS/replay,57 final tests và manual browser; xem Phase5 report |
| P41 | VERIFIED (local) | Hồ sơ tự khai private candidate-only, bounds/CAS/competing create và bảo toàn CV; API và browser save/reload, Phase5 report |
| P42 | VERIFIED (local) | Published/Closed/Archived + derived Expired; version/ownership, application snapshot, close/apply race cleanup; API và browser Phase5 |
| P50a/P50b | VERIFIED (local) | Role riêng, paged redacted operations/audit UI; CV permission+audit gate;2 tests riêng và browser |
| P61a/P61b | VERIFIED local / CI configured | ESLint/types/full60 tests/build, source guard/advisory audit0; remote CI chưa được xác minh; Phase6 report |
| P70a | VERIFIED proposal/rehearsal local | Payload shared local API test, IAM diff và rollout/rollback/cost assumptions; SAM/IAM/cloud runtime chưa kiểm chứng; ADR0014 |
| P70b | AWAITING NEW APPROVAL | Không deploy; cloud worker/operator integration và SAM validation còn gap |
| P22a | VERIFIED local | DOCX bounded ZIP/XML, CV/JD sync+worker, exact evidence, private MIME, manual application pin;63 tests + browser, Phase7 report |
| P51a/P51b | VERIFIED local | In-app atomic status delivery/settings/CAS/ring100; private application messaging chunks20/max1000/dedupe/receipt;67 tests + browser, Phase8 report |
| P60a/P60b | VERIFIED local / cloud gated | Indexed seek/cursor/filter/facets, primary detail và UI5rows; final tests + browser + synthetic500/10k payload, Phase9 report. AWS legacy, chưa thêm GSI |
| P22b/P62 | TODO / phụ thuộc task | Acceptance criteria tại REFACTORING_PLAN; không coi thiết kế là chức năng |
| P80 | DEFERRED | Theo ADR0010; không triển khai fit recommendation/ranking |

Structured PDF/DOCX parser/CV versions/JD drafts/taxonomy/durable document queue, ATS history, candidate fields, job lifecycle, Administrator, thông báo/trao đổi theo đơn và cursor jobs đã có local. Matching score/ranking hoãn theo ADR0010. Lint/CI non-deploy và cloud proposal đã có Phase6. OCR và CDN proposal chưa hoàn thành; cloud rollout chưa được duyệt mới, cursor AWS chưa tích hợp GSI.

## Nghiệm thu Phase2

P10/P20/P21/P23 hoàn thành phạm vi local. [Báo cáo đầy đủ](PHASE_2_REPORT.md) ghi files/data/API/UI/security, manual browser, giới hạn/rollback và phase tiếp. Final [suite36 test pass/0 fail](verification/2026-11-29-phase2-test.txt), [types/build pass](verification/2026-11-29-phase2-build.txt), [offline package exit0](verification/2026-11-29-phase2-package.txt), [24 runtime modules khớp hash/import pass và122 links hợp lệ](verification/2026-11-29-phase2-foundation.txt) cùng snapshot runtime. Chưa deploy/AWS/IAM/backfill; phase này không chứa lint mới hoặc model accuracy benchmark.

## Nghiệm thu Phase3

P24/P25a/P25b hoàn thành phạm vi local. [Báo cáo đầy đủ](PHASE_3_REPORT.md) và [pipeline](PROCESSING_PIPELINE.md). Final [suite47](verification/2026-11-29-phase3-test-final.txt), [TypeScript/build](verification/2026-11-29-phase3-build-final.txt), [offline package](verification/2026-11-29-phase3-package-final.txt), [28 runtime modules/hash/API import/policy/154 links](verification/2026-11-29-phase3-foundation-final.txt) thành công. Worker default local server hoàn tất synthetic CV; browser kiểm tra state CV/JD. Không automated browser E2E/accessibility audit. Không AWS calls/deploy/IAM/template/seed/backfill. Không đo chi phí hay accuracy corpus. Phase3 đã push và xác minh remote ref ở trên; chưa merge main.

## Tiến độ Phase5

Checkpoint P41/P42: [4 tests riêng](verification/2026-11-29-phase5-profile-lifecycle-test.txt), [suite55/55](verification/2026-11-29-phase5-suite-verified.txt), [types/build](verification/2026-11-29-phase5-profile-lifecycle-build.txt) đạt. Lần suite đầu lỗi fixture ATS cố ý reset status nhưng giữ history terminal; đã sửa fixture legacy hợp lệ, giữ nguyên fail-closed runtime; log lỗi lưu ở phase5-suite-checkpoint. [ADR0012](adr/0012-professional-profile-and-job-lifecycle.md). Chưa browser QA; không AWS calls.

P40/P41/P42/P50 hoàn tất local. [Báo cáo Phase5](PHASE_5_REPORT.md), ADR0010–0013. Final [57 tests](verification/2026-11-29-phase5-test-final.txt), [types/build](verification/2026-11-29-phase5-build-final.txt), browser candidate/HR/operator và responsive samples. Package/source checks tại report. Push/ref cập nhật sau Git; không merge/deploy.

## Baseline đã chạy trước thay đổi

- `npm test`: 12 tests passed, 0 failed.
- `npm run build`: passed, có TypeScript check và compression.
- Runtime/generated asset names ở baseline: `index-BbKEPU_i.js`, `index-DnBkogk8.css`.
- Reference pin `e0884cb10df481a6f9dd6bb440e2c9a56a4998de`: đọc code; không chạy test/runtime/deploy.

## Bằng chứng Phase1 (lịch sử)

Kết quả cuối Phase1: [24 test pass](verification/2026-11-29-phase1-test.txt), [build/typecheck pass](verification/2026-11-29-phase1-build-verified.txt), [package offline exit0](verification/2026-11-29-phase1-package.txt),17 runtime modules trùng source và import API/shared policy pass. Build ban đầu phát hiện nullable criteriaVersion type collision; đã sửa, giữ [log lỗi ban đầu](verification/2026-11-29-phase1-build.txt) để truy vết. Không có lint/browser E2E/AWS test trong phase này.

| Kiểm tra | Kết quả thực tế | Nguồn |
|---|---|---|
| `npm.cmd test` | 17 passed, 0 failed/skipped; 16 transitions và concurrent status CAS có assert | [test log](verification/2026-11-29-f01-test.txt) |
| `npm.cmd run build` | Exit 0; `tsc --noEmit`, Vite và Brotli/gzip pass | [build log](verification/2026-11-29-f01-build.txt) |
| `npm.cmd run package:aws` với npm offline/audit=false | Exit 0, chỉ tạo `.aws-build` tại local; không gọi AWS | [package log](verification/2026-11-29-f01-package.txt) |
| Kiểm tra artifact | 15 runtime modules trùng SHA-256 với source; packaged API import và shared policy pass | [kết quả JSON](verification/2026-11-29-f01-package-and-docs.json) |
| Kiểm tra docs | Spec gốc giữ nguyên khi chuẩn hóa CRLF/LF, 18 tài liệu chủ đủ; lần kiểm tra link đầu có kết quả80 | Cùng JSON trên; kiểm tra spec qua PowerShell StartsWith |
| `node scripts/check-local-foundation.mjs` | Pass; script lưu trong repo để chạy lại checks package/docs, không gọi AWS | [log lần kiểm tra cuối](verification/2026-11-29-f01-foundation-check.txt) |
| `git diff --check` | Exit 0 tại lần rà soát sau build | Chưa phải lint hoặc security scan |

Test integration dùng dữ liệu giả và temporary SQLite/files, dọn sau khi chạy. Barrier cho hai request đọc cùng trạng thái chứng minh một write thắng, write cũ409 và candidate nhìn đúng winner. Không phải phép thử tải AWS hoặc browser UI.

## Báo cáo Phase0/1 (lịch sử)

- Mục tiêu P00: bảo toàn context/kiến trúc và xác định gaps trước refactor. Mục tiêu F01: loại policy workflow trùng, giữ nghiệp vụ đang dùng.
- File runtime mới: `shared/application-workflow.mjs`, `.d.mts`; test mới `backend/tests/application-workflow.test.mjs`; script kiểm chứng chỉ đọc `scripts/check-local-foundation.mjs`.
- File sửa: `backend/api.mjs`, `backend/tests/api.test.mjs`, `frontend/src/shared/model.ts`, `frontend/src/shared/ApplicationStatusStepper.tsx`, `scripts/package-aws.mjs`, `README.md`.
- Tài liệu nền đã thuộc Phase 0: `AGENTS.md`; 18 tài liệu chủ và ADR index +5 quyết định. Phase 1 cập nhật contracts, tiến độ, changelog và thêm logs kiểm chứng cho từng task.
- Không xóa file source. Không thêm dependency. Không sửa template AWS, migration hoặc storage schema/key/index. API thêm public applicationAvailability và HR-only assessment, giữ URL/fields cũ.
- Business logic: dùng một danh sách trạng thái bất biến và hàm transition cho API/UI; giữ skip-forward/same-state; thêm fail-closed409 nếu trạng thái đang lưu không hỗ trợ. Ownership và CAS vẫn ở server.
- UI: stepper lấy policy dùng chung; CSS/layout/navigation không đổi. Chưa có kiểm thử browser mới.
- Security: trạng thái lạ không bị ghi đè âm thầm; negative ownership/role tests bổ sung. Không có kết luận đã pentest toàn hệ thống.
- Chi phí: chỉ chạy local, không tạo usage AWS mới từ công việc này; tài nguyên AWS đã tồn tại vẫn có thể tính phí. Chưa có phép đo Billing mới.

## Những gì chưa kiểm chứng

Automated browser E2E/toàn bộ thiết bị/accessibility, actual AWS state/IAM/event source delivery/quota, billed duration/memory, Billing/Cost Explorer, 500 hay10k concurrent users, model ground truth/metrics. Manual responsive samples Phase2/5 có trong báo cáo. Lint local đạt từ Phase6; CI remote cần evidence riêng. Chưa deploy thay đổi local. Legacy ATS chỉ có planner/test, chưa chạy migration dữ liệu thật.

## Phase5 hiện tại

`phase-5-ats-history` đã push và xác minh remote ref `ff6e8247b7e12bf69d76e1d16b69df22d06d7aae`. P40/P41/P42/P50 hoàn tất local; tests/build/browser/package evidence tại report. P30–P33 deferred theo ADR0010. Dùng dữ liệu synthetic; local-only gate giữ nguyên. Không tự merge main.

## Phase6 hiện tại

P61a/P61b/P70a hoàn tất phạm vi local. [Báo cáo Phase6](PHASE_6_REPORT.md), [cloud proposal](CLOUD_READINESS.md) và [ADR0014](adr/0014-local-quality-and-cloud-readiness.md). 60 tests, lint/types/build đạt; npm audit toàn dependency0 advisory. Remote CI chưa có bằng chứng run. Phase6 đã push/ref verified `f123258352818b2a92794e93a35736e3b9bdfaea`. P70b chờ duyệt; không đổi template/IAM/stack.

## Phase7 hiện tại

P22a DOCX hoàn tất local trên nhánh riêng, [báo cáo](PHASE_7_REPORT.md).63 tests trên Node22.23.5, lint/types/build, API sync/worker và manual browser candidate upload→parse→submit/HR manual/JD Pending→ready. ZIP/XML safety tests không phải malware scan. Không đổi AWS/IAM/infra hoặc thêm scoring; OCR P22b chưa hoàn tất.
