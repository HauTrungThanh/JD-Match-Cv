# Frontend architecture — Intermediate hiện tại

React19 + TypeScript + Vite + CSS, không đổi framework/router/UI library. Entry `frontend/src/main.tsx` giữ hash navigation, session/account và job/application state; CompanyProvider cung cấp company metadata. Recruiter/Administrator lazy imports; candidate/public/profile/auth modules hiện được import trực tiếp.

```mermaid
flowchart TD
  E[main.tsx: hash route và session] --> U[Public / candidate / profile / auth]
  E --> L[Lazy recruiter / administrator]
  U --> S[shared API / types / logo / workflow / dates]
  L --> S
  S --> H[http-json: timeout / cancellation / JSON]
  H --> A[Node API cùng origin]
```

API types tại `shared/model.ts`, contracts backend tại API_DOCUMENTATION/DATA_MODEL. `shared/job-dates.mjs` là nguồn ngày Việt Nam; `shared/application-workflow.mjs` là nguồn enum/transition. Không tạo enum7status chỉ frontend. `shared/http-json.mjs` được frontend JSON client dùng; raw operator CV-download chưa qua module này.

Styles: tokens → base/styles → workspace/public và styles theo feature. Không import `D:/frontend_exp/style.css` vào bundle; phân tích và mapping tại [DESIGN_SYSTEM](DESIGN_SYSTEM.md). Skill/application matrix và component inventory gộp trong [FRONTEND_AUDIT](FRONTEND_AUDIT.md), không tạo checklist components giả.

Thứ tự refactor dự kiến: tách HR table/detail/actions khi sửa nghiệp vụ tương ứng; module typed JD/matching contract trước report; hooks/request states chỉ tách khi giảm lặp thật. Giữ public detail độc lập catalogue; company provider/directory còn legacy array, cần backend paging trước tối ưu UI.

Routes giữ nguyên. Candidate chỉ vào dữ liệu của mình; HR chỉ công ty thành viên; operator riêng. Guard phía UI là trải nghiệm, quyền thật ở backend. API failure không thay bằng mock, JSON timeout35s không tự retry write. Kết quả test/browser có giới hạn trong SYSTEM_AUDIT.
