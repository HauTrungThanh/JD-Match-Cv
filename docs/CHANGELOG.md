# Changelog

## 2026-11-30 — bàn giao checkpoint lên main theo yêu cầu

- Giữ Basic46b4cdc tại nhánh backup riêng, main nhận lịch sử Intermediate và giao diện R54/R55 theo ADR0021; không force push hoặc deploy AWS.
- Cập nhật hướng dẫn clone/chạy demo và chính sách main hiện hành; CI kiểm tra main với quyền contents:read, không AWS credentials/OIDC/deploy. Đây là checkpoint bàn giao, không phải tuyên bố toàn bộ roadmap đã hoàn thành.

## 2026-11-30 — R55 / thông báo đầu hồ sơ và sáng/tối

- Chuyển Thông báo tuyển dụng lên đầu nội dung hồ sơ. Upload CV/gợi ý vẫn ngoài form sửa, HR vẫn chỉ xem thông tin.
- Thêm nút sáng/tối có label/bàn phím trên TopBar; lưu lựa chọn tại trình duyệt, fallback theo máy lúc mở trang. CSS tokens tối, native color-scheme, màu chữ nút/phân trang và thẻ đăng nhập đồng bộ; không dependency hoặc đổi navigation.
- Script cùng origin khôi phục theme trước CSS, asset `/theme.js` được phục vụ theo exact allowlist/no-cache; CSP giữ nguyên. Local lint/types/77tests/build và browser kiểm tra đạt; [R55 report](verification/2026-11-30-r55-ui.md). Chưa deploy/push.

## 2026-11-30 — R54 / tách quản lý CV khỏi chỉnh sửa thông tin

- Hồ sơ ứng viên luôn có thư viện/upload CV và việc làm gợi ý ở mục riêng; nút chỉnh sửa chỉ mở form thông tin cá nhân/nghề nghiệp. Công tắc opt-in lưu độc lập bằng thông tin đã lưu, không ghi bản nháp; lưu hồ sơ không tắt nhầm gợi ý.
- Trang hồ sơ HR chỉ hiện thông tin nghề nghiệp; tải CV đã nộp tại quản lý ứng viên của tin tuyển dụng. Giữ endpoint/phân quyền và immutable CV theo đơn; xóa CSS khối CV HR không còn dùng.
- Lint/types/76tests/build và browser synthetic desktop/tablet/mobile đạt. [Bằng chứng R54](verification/2026-11-30-r54-ui.md). Chỉ local, chưa push/deploy; không thay data model/service hoặc coi bản AWS đã cập nhật.

## 2026-11-30 — W62 / triển khai AWS theo phạm vi được duyệt

- Cập nhật hai Lambda và API ConditionCheckItem trên đúng bảng; change set chỉ3Modify, không replacement/service/index/config/seed/migration. Stack UPDATE_COMPLETE, SHA256 hai gói khớp release đã kiểm thử. [Biên bản](AWS_ROLLOUT_2026-11-30.md).
- Thêm script canary GET giới hạn20requests/5phút;16/16checks đạt, cộng2statusGET. Static build/catalogue/detail/dates/private projection/guest401 đạt.16REPORT ghép request IDs có billed usage; chi phí tính riêng Lambda không phải hóa đơn. Authenticated nghiệp vụ/worker cloud chưa nghiệm thu; main và remote giữ nguyên.

## 2026-11-30 — W60/W61 / chuẩn bị rollout AWS, chưa triển khai

- Xác thực lại CLI theo yêu cầu mở trình duyệt; đọc baseline live, lưu gói rollback khớp SHA256, không sửa AWS. Phạm vi/chi phí/canary/rollback tại [kế hoạch](AWS_ROLLOUT_2026-11-30.md).
- Template local bổ sung `dynamodb:ConditionCheckItem` trên đúng table cho API transactions. Lint/types/76tests/build/source guard/SAM validate/package/hash đạt; chưa apply IAM hoặc cập nhật Lambda, chờ duyệt W62.

## 2026-11-30 — R53 / khôi phục trang cuối và hồ sơ mặc định xem

- Local job search thêm capability tổng trang, bộ đếm theo filter/TTL và nhảy trực tiếp trang cuối; dùng chung JobPagination cho legacy/local, giữ cursor fallback. COUNT/deep OFFSET là đánh đổi local được ghi ADR0020; không mở DynamoDB Scan hoặc nhận mọi request vẫn bound50rows.
- Trang cá nhân mặc định xem thông tin nghề nghiệp; nút sửa mở form, CV library/cài đặt riêng. Hủy chưa lưu không ghi API; mỗi mục vẫn lưu độc lập. HR mở hồ sơ theo application ID từ phần chi tiết ứng viên, chỉ xem hồ sơ nghề nghiệp hiện tại và đúng CV đã nộp.
- Endpoint HR dùng guard recruiter/ownedApplication và projection allowlist; không lộ library/default CV/liên hệ tài khoản/settings/note/keys. Quyền bị thu hồi áp dụng lần đọc sau, file ứng tuyển giữ pin khi đổi CV mặc định. API owner/CAS cũ giữ nguyên, không stored schema/migration/dependency mới.
- Final Node22.23.5:76 tests đạt, lint/types/build; browser synthetic desktop1280/tablet768/mobile375 và smoke demo chính4175. Bấm tên ngay trong bảng mở hồ sơ, nút đánh giá dùng được bàn phím; sửa clipping tên tài khoản tránh đè sign-out trên tablet, lint/types/build tái kiểm tra đạt. [Báo cáo R53](verification/2026-11-30-r53-ui.md). Chỉ local, không push/deploy/main/AWS calls; không nghiệm thu toàn bộ Phase5.

## 2026-11-30 — R52 / bố cục đơn, thư viện CV và bộ lọc vị trí HR

- Thẻ đơn tách khoảng cách; trao đổi thu gọn bên phải, giới hạn chiều rộng và giãn tin nhắn. Không đổi luồng gửi/đọc hay phân quyền hội thoại.
- CV library chia từng thẻ, tên/default/metadata/trạng thái/thao tác theo nhóm; đổi tên thu gọn, lịch sử và phân tích mở khi cần. Tái dùng API private/immutable versions và icon/CSS tokens hiện có.
- HR tìm vị trí theo từ khóa không dấu và công ty trong danh sách API đã cấp quyền; hiển thị số lượng, xóa bộ lọc, empty state và tin đang xem ngoài bộ lọc. Không tự đổi tin khi lọc hoặc thay route/API thật bằng demo.
- Auth regression kiểm tra HR thật trên cả server thường và demo-enabled; chặn đọc đơn công ty khác và không cấp công ty HR thật cho demo. Final75tests/0fail, lint/types/build trên Node22.23.5; browser synthetic375/768/1280 và bản demo chính4175. Bằng chứng tại [R52 report](verification/2026-11-30-r52-ui.md).
- Không schema/dependency/service/IAM/template/AWS change, không merge main hoặc push. R52 là task con của Phase5, không phải toàn bộ Intermediate đã hoàn thành.

## 2026-11-30 — Intermediate V2 / Phase0 audit và stability fixes

- Checkpoint Git bundle/main+HEAD và9docs pending, main46b4cdc được người dùng xác nhận Basic backup và read-only remote SHA xác minh. Nhánh mới intermediate/phase-0-reconciliation kế thừa287ba94; không merge/main/cloud mutation.
- Lưu đầy đủ hai V2 prompts; thêm PROJECT_SCOPE/ROADMAP/SYSTEM_AUDIT/ADR0019, frontend audit/design/architecture, evidence index/learning resources. V2 là phạm vi bàn giao; Master/NLP/semantic Future, rule-based matching V2 là target chưa implement; cập nhật trạng thái lịch sử ADR0010/0018.
- JSON API client dùng shared/http-json với timeout35s bao gồm body, giữ AbortSignal, không tự retry write, invalidJSON/network messages. Thêm5tests; CI non-deploy filter intermediate/**; sửa DESIGN token path/README DOCX facts.
- Sửa nhóm nút header HR bị cắt trên mobile bằng3dòng CSS; có ảnh trước/sau và DOM bounds ở320/390/768/1280. Root overflow check ban đầu bỏ sót clipping, ghi rõ giới hạn trong audit. Full75tests/lint/types/build chạy lại sau CSS đạt.
- Script verify-local-persistence dùng4process synthetic, Basic source từmain và Current API. Ghi initial harness failures rồi fix workspace isolation/explicit seed; không đổi DB thực. Full baseline70/final75tests và lint/types/build đạt; browser samples/screenshots ngày thực hiện, không fullE2E/WCAG/cloud test.
- Chưa đổi schema/ATS enum/weights algorithm/IAM/template; chưa tạo MatchingRunV2/admin moderation/withdrawal; Git remote mutation và AWS rollout theo gateV2.

## 2026-11-30 — Phạm vi bàn giao và AWS service inventory (docs-only)

- Ghi nhận yêu cầu NLP/matching nâng cao chỉ dự kiến; AWS tập trung tác vụ liên quan, roadmap tổng thể giữ Phase0–7. ADR0018 không thay runtime hoặc mở scoring đang deferred.
- Thêm AWS_SERVICE_INVENTORY: Lambda/S3/DynamoDB/IAM/CloudWatch/SQS/Budgets/CloudFormation, phân biệt feature Streams/Function URL, template/cấu hình có điều kiện, biên bản29/11 và live chưa xác minh lại; liệt kê gaps cloud và đề xuất rút gọn.
- Không đổi code/dependency/IAM/template, không deploy/gọi AWS/xóa tài nguyên; chưa commit/push đợt tài liệu này. Không chạy lại runtime tests cho thay đổi chỉ Markdown.

## 2026-11-30 — Phase9 / phase-9-cursor-job-search

- Base Phase8 `049bc47`, push/ref verified. Chỉ local; AWS/main giữ nguyên.
- Local SQLite job_sort metadata ghi cùng entity SQL/CAS transaction, atomic legacy derivation/rebuild batch100 và indexed tuple seek; ngày ISO/id desc, không OFFSET.
- Cursor query/filter bound50 evaluated/51read, take1..10;200facet options/index, truncation flag và primary public detail API; legacy array tương thích/cloud mode gate.
- Frontend jobs dùng cursor/debounce/abort, tối đa3windows mỗi cycle;10desktop/5mobile, giữ2cột/5hàng, previous/next và không bịa total. Detail không tải cả catalogue; company routes/CompanyProvider còn legacy.
- Ba search tests, synthetic payload benchmark500/10k và browser paging/filter/detail/responsive; initial UDF/index SCAN+reopen fail giữ log, đã sửa plain metadata index và xác nhận EXPLAIN SEARCH. Final evidence tại Phase9 report.
- Không dependency/GSI/template/IAM/deploy mới. Cloud rollout cursor cần migration/projection/facet design/cost/approval; ADR0017.

## 2026-11-29 — Phase8 / phase-8-application-communication

- Base Phase7 `4429c42`, push/ref verified; main/cloud giữ nguyên.
- Notification trạng thái trong cùng transaction ATS; ring100/cursor20, private projection, settings candidate-only/CAS, mark read idempotent.
- Application messaging chỉ participants; chunk20/max1000, text bounds, request dedupe, independent monotonic read receipt; HR membership guard chặn race thu hồi quyền.
- UI thông báo tại Đơn đã nộp, settings tại Hồ sơ cá nhân, lazy conversation ở mỗi đơn và HR detail; giữ màu xanh/tokens/navigation. Sửa link profile và mobile padding sau browser QA.
- Local67 tests/lint/types/build ở checkpoint; final/package/security evidence tại Phase8 report. Không email/WebSocket/dependency/service/index/IAM mới. ADR0016.

## 2026-11-29 — Phase 7 / phase-7-docx-ingestion

- Base Phase6 `f123258`, đã push/ref verified. Không merge main/deploy.
- Bounded ZIP store/deflate + saxes XML UTF-8 cho DOCX CV/JD: paths/encryption/macro/embedding/ActiveX/DTD/CRC/overlap/expansion limits, không extract ra disk/fetch ngoài.
- Local CV/JD sync và isolated worker cùng provenance text-only/logical pages; sourceType/sourceFileKey additive, files private/MIME đúng, DOCX attachment.
- Immutable CV pin/submission và permission/audit giữ nguyên. DOCX application chỉ manual/unscored, không mở rộng scoring/recommendation.
- UI accept/help/file actions và warnings đồng bộ, giữ design/CSS/navigation. 63 tests trên Node22/lint/types/build và manual browser synthetic đạt; report ghi checkpoint test sai route trước sửa.
- Một runtime dependency saxes ISC + xmlchars MIT; không OCR/AWS service mới. P22b, notifications/messages và cursor paging tiếp tục phase riêng.

## 2026-11-29 — Phase 6 / phase-6-local-quality-and-readiness

- Base Phase5 `ff6e8247`, đã push/ref verified. Giữ main và AWS nguyên trạng.
- Thêm ESLint10/TypeScript ESLint chỉ dev, `lint`, `check:types`, `check`, source guard có unit test; sửa3 unused bindings, không mass-format.
- GitHub Actions non-deploy, Node22.23.5/lockfile, contents:read, no OIDC/secrets/AWS commands. Local60 tests/lint/types/build đạt; remote CI chưa xác minh.
- npm advisory audit toàn dependencies0; source guard chỉ signature/path giới hạn, không phải pentest hoặc full secret scan.
- Measurement runner dùng payload confirmed chung có local API rehearsal/PDF128KiB; không chạy AWS runner/preflight.
- Cloud proposal ghi diff ConditionCheckItem, chưa tích hợp document worker/operator cloud, rollback/stop/cleanup, giá công khai Singapore và công thức giả định. Không sửa infra/template.yaml, không tạo usage đo hay hóa đơn AWS. ADR0014.

## 2026-11-29 — Phase 5 / phase-5-ats-history

- Base Phase3 `b5744c8b`; không merge main/deploy. Push state/ref tại PROGRESS.
- P40: trạng thái application có append-only `statusHistory` cùng transaction CAS; ghi actor, thời gian, ghi chú private HR và request ID để retry không nhân đôi.
- API HR trả history trong tenant scope; candidate/public projection không nhận note hoặc history. UI HR thêm ghi chú và timeline, quy trình vẫn một chiều.
- Legacy planner dry-run/rollback; không bịa thời gian/actor, giữ terminal `Đã kết thúc` mơ hồ không đổi và đánh dấu cần xem xét.
- P30–P33 fit score/ranking deferred theo ADR0010; AWS/IaC/deploy không đổi.
- P41: candidate-only structured professional profile, bounds/CAS và dữ liệu tự khai tách PDF. Form responsive dưới hồ sơ/CV, không bật recommendation.
- P42: CAS close/archive, derived Expired, application giữ public JD snapshot; job transaction guard khi rubric đã khóa; HR giữ company management sau archive.
- P50: Administrator role/bootstrap local riêng; metadata/error/audit UI có pagination, default không đọc CV. Quyền CV tách riêng và audit durable trước trả bytes. SQLite/DynamoDB page adapters; no new service/index/dependency.
- Final57 tests/types/build và manual browser candidate/HR/operator đạt; package/source checks xem Phase5 report. Lint chưa cấu hình, không claim cloud hoặc model quality.

## Unreleased — Phase 3 / phase-3-processing-foundation

- Base Phase2 `ac30040`, đã push/verified. Không merge main.
- P24: versioned data-only skill catalog, Unicode boundaries/longest aliases/ambiguous unknown, canonical skill evidence trong parser v2. Không tự reparse hay thay rubric.
- P25: durable local task/outbox transaction, deterministic dedupe, CAS lease/fencing, retry/backoff3 attempts và Failed/deadLetter; status API owner/company scoped, không lộ private source keys.
- Local worker process + isolated parser thread timeout15s, bounded queue pages và recovery polling; CV source immutable, JD parse finalization atomic, pending draft edit/publish409. Manual authored fields được giữ nguyên.
- UI hiển thị actual pending/processing/completed/failed; bounded polling. 47 tests/types/build đạt, browser local pending→completed CV/JD đã quan sát. Chưa có automated E2E/accessibility audit/lint/AWS test.
- Thêm tasks P41/P42 cho profile fields/job lifecycle còn thiếu. Không dependency/IaC/cloud change. Xem PHASE_3_REPORT và PROCESSING_PIPELINE.

## 2026-11-29 — Phase 2 / phase-2-document-management

- Base Phase1 `9cb5ba6`, đã push/verified; không merge main.
- P10: additive schemaVersion2 document contracts, deterministic legacy migration planner/conditional rollback; generalized bounded CAS transactions for SQLite and offline DynamoDB builder. No real database migration or cloud mutation.
- P20: candidate CV library/default/rename/private preview/immutable versions and application pin; tombstone retention, count bounds, conditional writes and safe cleanup on known failures.
- P21: bounded PDF extraction shared by library/screening/recommendation, vi/en structured parser with evidence/warnings/unknowns, private JSON persistence and candidate view. No OCR/trained model/accuracy claim.
- P23: private text/PDF JD drafts, save/reopen/review, exact-version confirmed publication in transaction, duplicate replay and date stability. Manual publication now requires confirmed:true; frontend and fixtures updated.
- Green CSS/navigation retained; new feature components integrated. Final local tests36; manual browser candidate/HR flows and responsive samples checked. Detailed evidence/limitations in PHASE_2_REPORT and PROGRESS. No AWS deployment or new dependencies.

## 2026-11-29 — Phase 1 / phase-1-business-rules

- Base: Phase 0 commit `f4aa64c029def8251abdafee01ec60c7d3411a89`, đã push và xác minh remote. Main chưa merge/thay đổi.
- F01: shared forward-only workflow, immutable labels, unknown state409, idempotency/ownership/concurrent CAS tests.
- F02: Vietnam deadline policy shared by server/UI, rechecked before acceptance write, cleanup for upload crossing midnight, expired/invalid jobs excluded from recommendations; public availability snapshot added.
- F03: backend pure weighted rubric assessment with version/component points; UI consumes private API assessment, no frontend score arithmetic. Pending/manual/invalid/version mismatch stay unscored. Public/candidate responses remain free of rubric/assessment.
- No dependency, database migration, infrastructure change or AWS deployment. Complete phase tests/build/package evidence is recorded in PROGRESS before commit/push.

## 2026-11-29 — Phase 0 / phase-0-system-audit

- Preserved the user's complete Master Prompt in `PROJECT_SPEC.md`; appended section 27 and new local-only AWS gate.
- Added docs ownership map, current system/reference gap analysis, data/API/architecture/security/testing/processing/evaluation/deployment docs, roadmap and ADRs.
- Corrected AWS IAM transaction hypothesis in docs; existing PutItem/UpdateItem correspond to transaction Put/Update actions.
- Added user's one-phase/one-branch workflow, descriptive commits, push after phase acceptance, no codex branch prefix, no implicit main merge/AWS deployment.
- Runtime changes for F01 belong to Phase 1 and are excluded from this phase's commit.
- Phase 0 index snapshot independently verified: 12 tests passed and TypeScript/build/compression passed; source runtime unchanged. Lint/browser E2E/AWS/model quality unverified.
- Evidence/results in `PROGRESS.md`.
