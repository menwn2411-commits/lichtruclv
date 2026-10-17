# Đưa mã nguồn lên GitHub bằng VS Code

Repository đích: https://github.com/menwn2411-commits/lichtruclv

1. Cài Git, Node.js 22.9 trở lên và VS Code.
2. Trong VS Code chọn **Clone Git Repository**, nhập URL trên và mở thư mục vừa clone.
3. Giải nén gói mã nguồn; sao chép toàn bộ nội dung bên trong thư mục `lichtruclv` vào thư mục vừa clone (bao gồm `.gitignore`, `.env.example`, `.dockerignore`). Giữ thư mục `.git` của bản clone.
4. Mở Terminal tại đây, chạy `npm run check` và `npm test`.
5. Trong **Source Control**, chọn **Stage All Changes**, nhập thông điệp `Add open-source scheduling application`, chọn **Commit** rồi **Sync Changes / Push**. Đăng nhập tài khoản GitHub của chủ repository nếu được hỏi.
6. Kiểm tra trên GitHub đã thấy `public/`, `server/`, `tests/`, `README.md` và `LICENSE`.

Không tải riêng file ZIP lên repo: GitHub không tự giải nén ZIP thành các file mã nguồn để sửa. Không thêm thư mục `data/`, file `.env` hoặc file sao lưu lịch có thông tin nhân sự.

Nếu tiếp tục dùng ChatGPT để ghi mã lên repo mà GitHub trả `403 Resource not accessible by integration`, vào phần cài đặt ứng dụng GitHub đã kết nối, kiểm tra tài khoản/repository được cấp quyền và chấp thuận cập nhật quyền ghi nếu có. Quyền tự động phê duyệt trong ChatGPT khác với quyền API mà GitHub cấp.

Sau khi đồng bộ mã, xem `README.md` để chạy và triển khai. Chỉnh GitHub không tự xuất bản lại website Sites hiện tại.
