# JD Match CV

Giao diện ứng dụng tuyển dụng tham chiếu [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill). Màn hình chính lần lượt đưa người dùng đến việc đăng nhập, đọc tin tuyển dụng và duyệt hồ sơ có bằng chứng.

## Hệ thiết kế

- Dùng Bricolage Grotesque cho tiêu đề màn hình và Source Sans 3 cho biểu mẫu, bảng và nội dung. Số điểm dùng chữ số có độ rộng cố định.
- Dùng một màu xanh cho hành động chính và lựa chọn hiện tại. Màu trạng thái đi cùng nhãn hoặc điểm để người dùng đọc được ý nghĩa của chúng.
- Dùng token trong `frontend/src/styles/tokens.css` cho nền, màu chữ, viền, trường nhập và vòng focus. Các màn hình dùng chung nút và bố cục điều hướng. Phân tích CSS tham chiếu và quy tắc V2 tại [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).
- Phản hồi tương tác ngắn, có trạng thái focus rõ. Màn hình nhỏ dùng các nút đủ lớn và đưa bằng chứng được mở vào vùng nhìn. Tôn trọng lựa chọn giảm chuyển động.
- Tin ứng viên trình bày mô tả và nhiệm vụ công khai. Giao diện HR hiển thị tiêu chí riêng và đoạn trích liên quan.

## Tổ chức mã giao diện

JD Match CV dùng component React và TypeScript cho cấu trúc, stylesheet riêng cho bố cục, ảnh nền và hiệu ứng tương tác.

- Đặt cấu trúc màn hình, dữ liệu hiển thị và xử lý tương tác trong các component `.tsx`. Dùng các component chung cho những phần lặp lại như thanh điều hướng.
- Chỉnh phần nhìn trong `frontend/src/styles/`. `tokens.css` chứa biến thiết kế dùng chung, `styles.css` chứa kiểu nền tảng và bảng HR, `workspace.css` chứa kiểu cho các màn hình tài khoản, còn `public.css` chứa kiểu cho trang việc làm, biểu mẫu và ảnh.
- Dùng Grid hoặc Flexbox cho bố cục chính. Xử lý trạng thái hover, focus, chuyển động và màn hình nhỏ bằng CSS. Khi dùng ảnh nền hoặc hiệu ứng làm mờ, giữ độ tương phản của chữ và biểu mẫu.
- `frontend/index.html` là điểm khởi động của ứng dụng. Vite xuất giao diện vào `dist/` khi build.

## Tham chiếu giao diện và chuyển động

- Ở màn hình đăng nhập, tham khảo cách tách ảnh nền và khung biểu mẫu có `backdrop-filter`. Chọn lớp phủ đủ tương phản để chữ và nút đọc rõ trên ảnh.
- Nếu dùng nhãn nổi, cho nhãn dịch lên khi ô được focus hoặc đã có nội dung. Nhãn tiếp tục ở vị trí đó khi người dùng nhập email sai định dạng. Liên kết nhãn với ô nhập bằng `htmlFor`.
- Tham khảo gạch chân chuyển động bằng pseudo-element và hiệu ứng phóng nhẹ của icon. Dùng hiệu ứng để phản hồi thao tác, với trạng thái `:focus-visible` rõ ràng cho bàn phím.
- Viết chuyển động trong CSS bằng `transform` và `opacity` khi phù hợp. Tôn trọng `prefers-reduced-motion` và thử cả màn hình nhỏ.
