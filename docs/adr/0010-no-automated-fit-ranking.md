# ADR 0010 — Không triển khai điểm phù hợp hoặc xếp hạng ứng viên

- Ngày: 29/11/2026.
- Trạng thái: Superseded về phạm vi trì hoãn toàn bộ rule-based matching bởi ADR0019 theo yêu cầu V2 ngày30/11/2026. Nội dung dưới giữ làm lịch sử; không dùng để phủ nhận P0 V2 hoặc gọi engineV2 đã triển khai.
- Phạm vi: quyết định triển khai local; không thay Master Prompt gốc.

## Bối cảnh

Roadmap có đề xuất điểm CV–JD và xếp hạng ứng viên. Các kết quả đó có thể ảnh hưởng cơ hội việc làm, dù giao diện gọi là "tham khảo" hoặc có người duyệt.

## Quyết định

Không xây, tối ưu hoặc đưa vào sản phẩm model/rule tính độ phù hợp ứng viên, điểm tổng hợp, thứ hạng, shortlist/reject hoặc recommendation dựa trên điểm phù hợp. Không tạo benchmark/accuracy claim cho những quyết định này. P30a–P33b được đánh dấu deferred, không phải đã hoàn thành.

Sản phẩm tiếp tục hỗ trợ tác vụ trung tính: xử lý và trình bày dữ liệu CV/JD có nguồn, ghi lại bằng chứng trích xuất để con người tự xem, lưu trạng thái do HR chủ động chọn, quản lý quyền truy cập và lịch sử thao tác. Thiếu trường được biểu thị unknown; hệ thống không suy diễn năng lực hoặc quyết định tuyển dụng.

ADR này không yêu cầu thêm, thay đổi hoặc tự động hóa rubric đang tồn tại; runtime rubric hiện có vẫn theo hợp đồng cũ. Không mở rộng score/filter/rank đó trong phase khác.

## Phương án khác

- Triển khai hybrid score nhưng ghi disclaimer: không chọn vì vẫn tạo tín hiệu xếp hạng có thể ảnh hưởng quyết định.
- Gọi model score "recommendation": không chọn vì tên không thay đổi chức năng.
- Bỏ toàn bộ parser/evidence: không chọn vì parser đang phục vụ ingest và kiểm tra nội dung có nguồn, không đưa ra quyết định.

## Tác động và giới hạn

P31 result/rank contract, P32 fit recommendation cache và P33 benchmark không được triển khai. Tài liệu thuật toán cũ chỉ là bản Proposed, không phải runtime. Giữ nguyên CV/JD parsing, ATS thao tác bởi người dùng và privacy boundary. Không có thay đổi AWS, schema hoặc chi phí.

## Khôi phục

Không có migration. Nếu phạm vi sản phẩm đổi, cần review lại policy và ADR trước khi thay đổi roadmap; không được coi ADR này là cho phép triển khai scoring.
