# Phase9 — cursor job search local

Hoàn tất local ngày30/11/2026; checkpoint bắt đầu29/11. Nhánh `phase-9-cursor-job-search`, base Phase8 `049bc47c77478fe733e5329ac1a6ddd470783243` đã push/remote verified. P60a/P60b trong phạm vi local; cloud cursor còn gated, không merge main/deploy.

## Thay đổi

- Backend jobs/search.mjs + storage/local-jobs.mjs mới; local-store ghi derived job_sort cùng SQL entity mutation và index/rebuild metadata atomic. Tuple seek theo canonical ISO/id DESC, partial Published/legacy, evaluation50/read51/take1..10. Facets3indexes/max200options; privacy allowlist và primary detail. [ADR0017](adr/0017-bounded-local-job-cursors.md).
- API thêm jobs mode/search/facets/detail, giữ array cũ; AWS mode legacy vì chưa GSI mới. Không dùng unbounded list để giả cursor.
- Frontend JobCatalogue mới; JobFilters nhận facet options, JobResults share breakpoint helper; CandidateWorkspace/main/api chuyển jobs list sang cursor và detail primary. Debounce200ms/abort, tối đa3windows/cycle, filters reset page, previous/next, sparse empty có nút tìm tiếp. Giữ10card/2cột desktop và5card/mobile, tối đa5hàng, không redesign/navigation.
- Tests job-search.test.mjs và script benchmark-job-search.mjs mới. Không dependency/source file xóa/template/IAM/GSI mới. Company directory/detail và CompanyProvider vẫn legacy, chưa claim toàn luồng bounded.

## Kiểm chứng

| Phạm vi | Kết quả / nguồn |
|---|---|
| Initial search test |0/2: UDF expression index query SCAN và reopen lỗi; [giữ log](verification/2026-11-29-phase9-search-test.txt). Đã thay plain job_sort/index, không đổi assertion để bỏ qua lỗi |
| Targeted final |3/3: legacy metadata/reopen/rollback, indexed seek/ties/invalid dates/filter/sparse cursor/negative scope/privacy, public API/detail/cloud gate/facets cap; [log](verification/2026-11-29-phase9-search-test-final.txt) |
| First full quality checkpoint |69 pass/0fail, lint/types/build; [log](verification/2026-11-29-phase9-check.txt), trước thêm legacy rebuild test |
| Final quality |70 pass/0fail, lint/types/build; [log](verification/2026-11-30-phase9-check-final.txt) |
| Package/guard/foundation |[package](verification/2026-11-30-phase9-package.txt), [guard](verification/2026-11-30-phase9-source-security.txt), [foundation](verification/2026-11-30-phase9-foundation.txt) |
| Browser synthetic |127.0.0.1:4183, riêng DB/catalog tổng hợp. Desktop1280:10cards/2columns, next page2 thành công; filter no-experience reset page1/trả4tin; clear và mobile390:5cards/1column, không overflow. Click card mở đúng detail/deadline/date/login CTA; console errors0 |

Browser selector getByLabel không khớp, dùng combobox role từ DOM snapshot và chọn thành công. Không sửa runtime để phục vụ selector. Không automated E2E/accessibility/all-device hoặc cloud test. Loading được quan sát; API malformed/filter/cursor negative đã chạy, browser offline/error/throttle chưa mô phỏng.

## Payload benchmark — dữ liệu đo local, không usage AWS

Chạy Node22.23.5: `node scripts/benchmark-job-search.mjs`. Temporary SQLite,500và10.000tin tổng hợp; cùng fields/date/content, first10 equivalent asserted; warmup1và5samples/path. [Raw JSON](verification/2026-11-30-phase9-payload-benchmark.json) ghi query plan, samples, bytes và exclusions.

| Catalog | Array JSON | Cursor first10 JSON | p50 array / cursor local |
|---|---:|---:|---:|
|500tin|738.891bytes|15.089bytes|15,541ms /0,953ms|
|10.000tin|14.788.891bytes|15.089bytes|278,229ms /0,927ms|

Đây là giảm lượng dữ liệu cho trang đầu, không phải cả catalogue; tổng browsing nhiều trang khác. p95 là max của5samples, chưa statistical load benchmark. Không gồm HTTP/network, browser/company/logo/facet requests, concurrent traffic hoặc sparse-filter latency. Gzip bytes trong JSON chỉ offline comparison, API private hiện không nén. Không dùng timing/bytes này thay Lambda Billed Duration, DynamoDB units hoặc Billing.

## Giới hạn, rollback và phase tiếp

Cursor không snapshot, tin mới phía trước thấy sau refresh; chỉnh/lifecycle có thể làm đổi kết quả giữa trang. Sparse filter không có global search index, mỗi request bound nhưng tổng tìm có thể phải qua nhiều windows. Facets metadata không hứa đầy đủ sau200options; UI hướng search. Local startup rebuild metadata trong transaction có thời gian theo catalog, batch100 chỉ giới hạn bộ nhớ, không giới hạn tổng lock time. Không mở DB người dùng để backfill ở phase này.

Rollback local sau backup: drop records_jobs_seek trước chạy writer cũ để roll-forward rebuild, giữ entity JSON/files/column/facet indexes. Không xóa database. Cloud cần sparse GSI +write-path/index migration/recheck eventual/facets và cost/approval riêng; chưa đủ deploy cursor. Không tạo usage AWS từ phase này, tài nguyên cũ vẫn có thể tính phí.

P62 tiếp theo đo asset/cache proposal; P22b OCR cần runtime/corpus/license/benchmark rồi adapter. P70b chờ approval mới; P30–P33/P80 deferred ADR0010.
