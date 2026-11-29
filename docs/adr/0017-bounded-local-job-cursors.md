# ADR0017 — Cursor việc làm có bound, local trước

Ngày29/11/2026. Accepted local; AWS index proposal chưa được duyệt.

## Quyết định

P60 giữ `/api/jobs` array tương thích, thêm `/api/jobs/mode`, `/search`, `/facets` và `/api/jobs/:id`. Local SQLite thêm adapter column `job_sort` chuẩn ISO và index ngày+key giảm dần; tuple seek, không OFFSET. Mỗi request đọc tối đa51rows, đánh giá50, trả1..10tin sau lọc. Cursor phiên bản1 gắn query/filter, chứa tuple cuối đã xét; không drop kết quả khi dừng đủ take. Future date giữ thứ tự theo timestamp thực như legacy; invalid/missing sort cuối, display vẫn safe. Không thay ngày đăng khi sửa. Closed/Archived không trong partial index; Expired vẫn như public list cũ nhưng không nhận đơn.

Mọi adapter create/update/transaction/createAndUpdate ghi `job_sort` cùng SQL statement, kể cả CAS failure/rollback; entity JSON không đổi. Facet DISTINCT từng expression index chỉ trả tối đa200options, flag truncated; không fetch mọi JD để tạo bộ lọc. Search text không dấu như frontend hiện tại, exact title/location/experience giữ nguyên. Sparse filter có thể trả trang rỗng với cursor; UI không kết luận hết dữ liệu nếu còn cursor. UI gom tối đa3windows/request cycle, debounce/abort stale responses; desktop10/mobile5card tối đa5hàng, trước/sau, không bịa total count. Navigation giữ nguyên.

App việc làm không tải toàn catalogue; detail đọc primary job, applications dùng snapshot sẵn có. Company directory/detail và CompanyProvider vẫn là legacy access patterns, được ghi rõ chưa tối ưu. Không gộp task khác để che fetch còn lại.

## Cloud gate

GSI scope/secondary hiện tại chỉ HASH, không thể hứa thứ tự ngày hoặc đọc có bound rồi sort toàn catalogue. Không sửa template/IAM hoặc trả “cursor” giả qua store.list. AWS mode=legacy giữ frontend/list đang chạy. Cursor search/facets503 nếu adapter chưa hỗ trợ. Proposed GSI `publicJobs`: jobScope HASH +jobSort RANGE, sparse chỉ Published, projection public fields/keys cần review thay ALL; derived canonical date +id tie, descending. Cần transactional dual-write fields trên mọi publish/edit/lifecycle, migration legacy dry-run/checkpoint/rollback, concurrent lifecycle tests và query primary recheck khi GSI eventual. Facet catalogue cần materialized counts có bounds/reconcile. Partition PUBLIC có thể hot khi traffic cao; sharding/CDN/search phải quyết định bằng workload. Đây chưa là implementation AWS hoặc scale benchmark.

## Migration/rollback

Local mở DB tạo column metadata và4indexes additive, không sửa entity JSON. Khi thiếu column/seek index, dựng metadata theo batch100 trong cùng transaction rồi tạo index; crash rollback cả ALTER/rebuild. Không dùng UDF trong persisted expression index: bản thử đầu SCAN và reopen lỗi, đã thay bằng plain column rồi xác nhận EXPLAIN SEARCH. Trước rollback code sau backup, drop `records_jobs_seek` để không tin metadata do writer cũ không cập nhật; giữ column/JSON/files và3facet indexes built-in. Khi trở lại code mới, thiếu seek index kích hoạt rebuild lại metadata. Chưa chạy migration/drop trên DB người dùng. Tests tạo/reopen temporary legacy DB và rollback simulation. AWS vẫn giữ legacy, không migration cloud. Client history cursor không phải snapshot: insert mới phía trước chỉ thấy khi làm mới; edit/delete có thể đổi kết quả giữa trang. Không claim exact total/consistency cloud. P60 verified chỉ local; cloud readiness gate vẫn riêng.
