# API contracts — As-Is

Nguồn runtime: `backend/api.mjs`, `companies.mjs`, `profile.mjs`; frontend types `frontend/src/shared/model.ts`. Cùng origin; mutation cần Origin khớp. Cookie session HttpOnly; client không chọn role để vượt quyền. Chưa version prefix, OpenAPI hay cursor API. Phase1 giữ URL, thêm fields response có tương thích ngược.

## Public và authentication

| Method / path | Payload | Response / lưu ý |
|---|---|---|
| GET `/api/jobs` | — | `PublicJob[]`, newest publishedAt; không criteria/ownerId; pagination frontend |
| GET `/api/companies` | — | Public company list, profile/logo/jobCount |
| GET `/api/company-logos/:id/:version` | — | Public logo bytes; id64hex/version32hex |
| GET `/api/session` | cookie | Account hoặc null |
| GET `/api/auth/options` | — | `{demo:boolean}` |
| POST `/api/auth/register` | `{name,email,password,role?}` | 201 Account + cookie; chỉ candidate |
| POST `/api/auth/login` | `{email,password,remember?}` | 200 Account + cookie; remember boolean |
| POST `/api/auth/logout` | — | null, xóa session/cookie |
| POST `/api/auth/forgot-password` | `{email}` | 202 `{sent:true}` hoặc 503 chưa có sender; không tiết lộ email tồn tại |
| POST `/api/auth/reset-password` | `{token,password}` | `{reset:true}`, invalidate credentials/session |
| POST `/api/auth/demo` | `{role}` | Chỉ khi demoAccounts được cấu hình; không auth shortcut production mặc định |

Account projection `{id,name,email,role}`. Role thực tế candidate/recruiter. PublicJob: `{id,title,department,location,summary,responsibilities,company,workMode,employmentType,overtime,salary,schedule,address,requirements,benefits,experience,publishedAt,applicationDeadline}`. Dates `string ISO | null`, optional legacy descriptive fields theo frontend type. Không trả criteriaVersion/criteriaLocked/criteria/ownerId.

Phase1 bổ sung `applicationAvailability:{accepting:boolean,reason:open|expired|invalid-deadline|invalid-time}`. Đây là snapshot từ policy deadline raw; ngày raw không hợp lệ có thể projection thành null nhưng accepting vẫn false. Missing deadline giữ legacy open, ngày hợp lệ tính hết ngày VN. GET vẫn giữ tin expired cho lịch sử; POST application trả409 nếu expired/invalid, kể cả khi upload/parse đi qua midnight. Recommendations bỏ các tin đó.

## Signed-in candidate / profile

| Method / path | Contract | Quyền |
|---|---|---|
| GET/PATCH `/api/profile` | PersonalProfile / fields name,phone + role fields | Chỉ tài khoản hiện tại, PATCH CAS |
| POST `/api/profile/cv` | multipart `cv` PDF <=3MiB; 201 fileName/uploadedAt | Candidate; một CV thay thế |
| GET `/api/profile/cv` | Private PDF attachment, no-store | Candidate owner |
| GET `/api/profile/recommendations` | `{job:PublicJob,score,matchedTerms}[]` | Candidate opt-in + CV; off403/noCV409/unreadable422 |
| POST `/api/applications` | multipart `jobId`, `cv`; 201 Application | Candidate; duplicate409, wrong PDF400/413/415 |
| GET `/api/applications` | `Application[]` newest submittedAt | Chỉ candidate hiện tại |

PersonalProfile thêm phone, positionTitle(HR), location/desiredTitle/recommendationsEnabled(candidate), cv metadata hoặc null. PATCH candidate phải gửi recommendationsEnabled boolean; mặc định false khi tạo account. Application public `{id,jobId,candidateId,candidateName,fileName,submittedAt,status}`; không evidence/review/rubric.

## Recruiter — tiền tố `admin` hiện tại

| Method / path | Contract | Quyền / đồng thời |
|---|---|---|
| GET/POST `/api/admin/jobs` | Private Job[] / NewJob → 201 Job | Recruiter owner/member; tạo tin public ngay hiện tại |
| PATCH `/api/admin/jobs/:id/criteria` | `{criteriaVersion,criteria:[{label,weight,required}]}` → Job | Chưa có application, tổng100; stale/locked409 |
| GET `/api/admin/jobs/:id/applications` | PrivateApplication[] | Owned job/company |
| GET cùng path `?withJob=1` | `{job:Job,items:PrivateApplication[]}` | Rubric đọc sau list; frontend dùng snapshot để rank |
| PATCH `/api/admin/applications/:id` | `{status}` → PrivateApplication | Owned application; CAS; F01 shared policy |
| GET `/api/admin/applications/:id/cv` | PDF attachment, no-store | HR có quyền job; unauthorized candidate403/otherHR404 |
| GET `/api/admin/companies` | Managed CompanyProfile[] | Recruiter scope |
| PATCH `/api/admin/companies/:id` | CompanyInfo + profileVersion | Owner/member; CAS stale409 |
| POST `/api/admin/companies/:id/logo` | multipart `logo`, PNG tối đa1MiB; UI chuyển ảnh gốc thành PNG vuông trước gửi | Owner/member; server kiểm tra PNG/dimensions/size |
| GET/POST `/api/admin/companies/:id/members` | Member[] / `{email}` → invite | HR cùng công ty; invitation expiry7ngày |

Private Job thêm criteria, criteriaVersion/Locked. PrivateApplication thêm evidence `{[criterionId]:{status,quote?,source?}}`, manualReview, hasCv, criteriaVersion, optional reviewState pending/completed/manual. Đây chưa phải HybridMatchingResult 40/20/30/10. Không expose storage JSON nguyên bản.

F03 bổ sung `assessment`: algorithmVersion=`rubric-evidence-v1`, criteriaVersion, score(number|null), status(qualified|missing|manual|pending), reason, requiredMatched/Count, matchedWeight/totalWeight và criteria[{id,status,points,maxPoints,required}]. Chỉ HR cùng tenant nhận assessment qua GET inbox hoặc PATCH status; candidate/public projections tuyệt đối không trả field này. Pending/manual/invalid/version mismatch score=null. Dữ liệu response được tính từ locked rubric/snapshot khi đọc, không ghi assessment vào application record.

NewJob dùng title/company/department/location/summary/responsibilities và fields mô tả công khai, schedule{days,start,end}, criteria không id, applicationDeadline tùy chọn. Server cấp id/publishedAt/criteria ids. UI không được gửi publishedAt để sửa ngày đăng.

## Company invitations

GET `/api/company-invites/:token` trả email/companyName cho token hợp lệ, có throttle. POST `/api/company-invites/register` nhận token/name/password, tạo HR cho email được mời; POST `/api/company-invites/login` nhận token/password, xác minh HR email lời mời. POST `/api/company-invites/accept` nhận token, cần recruiter session email khớp. Token secret không ghi log hay dùng URL mẫu thật trong tài liệu.

## Lỗi và workflow

JSON `{error:string}`: 400 validation, 401 chưa auth, 403 sai role/origin, 404 không tồn tại/không sở hữu, 409 conflict, 413 size, 415 content type, 422 không đọc được CV, 429 throttle, 500 lỗi nội bộ. Message hiển thị tiếng Việt; chưa có error code/requestId chuẩn hóa.

F01: đích không hợp lệ400; trạng thái hiện tại không nhận diện409; backward409; same-state200 không ghi; forward200 và conditional write. Cho phép bỏ qua bước tiến như hiện tại. API vẫn kiểm tra ownership trước policy. Concurrent change409, client tải lại.

## Planned contracts

CV versions, parsing task status, JD Draft/confirm, matching runs/report, cursor filtering, ATS history, messages/notifications và Administrator **chưa có endpoint**. Thiết kế chúng trong task tương ứng rồi cập nhật tài liệu/types/test cùng lúc. Không tạo route giả hoặc trả mock để lấp khoảng trống.
