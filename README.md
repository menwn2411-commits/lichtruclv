# lichtruclv

Mã nguồn mở quản lý lịch trực và phân công công việc Khoa Xét nghiệm. Giấy phép MIT: có thể tải về, sửa giao diện, thay quy tắc và triển khai trên hạ tầng riêng.

Bản này được tách từ website Sites đang dùng. **Repository không chứa nhân sự, lịch thực tế, lịch sử Git nội bộ hoặc khóa API.** Khi mở lần đầu, danh sách nhân sự và lịch để trống; có thể thêm mới hoặc khôi phục bản sao lưu riêng.

## Chạy trên máy tính / VS Code

Cài Node.js 22.9 trở lên, mở terminal:

```bash
git clone https://github.com/menwn2411-commits/lichtruclv.git
cd lichtruclv
npm start
```

Mở `http://127.0.0.1:3000`. Không cần `npm install`: ứng dụng chỉ dùng thư viện có sẵn của Node.js.

Để sửa trong VS Code:

```bash
code .
npm run dev
```

Sửa `public/app.js` cho nghiệp vụ, `public/app.css` cho giao diện, `public/index.html` cho khung trang, `server/index.mjs` cho lưu dữ liệu. Sau khi sửa JavaScript/CSS, tải lại trang. Máy chủ tự khởi động lại khi sửa file trong chế độ dev.

```bash
npm run check
npm test
```

## Các tính năng đã có

- Nhân sự, vị trí mặc định và tua trực; PCCV sáng/chiều, bao gồm ANA, QLKT và QLCL.
- Gợi ý theo năng lực; kiêm nhiệm có cảnh báo; tìm tên không dấu.
- Kéo thả thứ tự tên trong ô, di chuyển giữa ô, ghi chú riêng sau tên.
- Sao chép PCCV giữa ngày; bảo vệ ngày đã chốt.
- Xin nghỉ sáng/chiều, 0,5 công mỗi buổi; duyệt chỉ gỡ đúng buổi nghỉ.
- Quy tắc trực, ra trực và ca gãy T+2 từ tháng 11/2026, cả cuối tuần.
- PNG PCCV một ảnh dọc 9:16 mỗi ngày; PNG lịch trực A4; bỏ dòng trống và chú giải trạng thái khi xuất.
- Sao lưu/khôi phục JSON, xuất CSV; lưu tự động trên máy chủ, phát hiện xung đột khi nhiều cửa sổ cùng sửa.

## Chuyển dữ liệu đang dùng

1. Tại website Sites hiện tại, bấm **Sao lưu** và giữ JSON ở nơi riêng.
2. Chạy bản này; vào **Khôi phục** rồi chọn JSON vừa tải.
3. Chờ thông báo **Đã lưu online**: ở bản này nghĩa là đã lưu trên máy chủ đang chạy Node.js.
4. Đối chiếu nhân sự, lịch và vài ngày đã chốt trước khi chuyển sang dùng chính thức.

Không đưa JSON nhân sự hoặc thư mục `data/` lên GitHub. API key Gemini không nằm trong sao lưu và không được lưu trong dữ liệu máy chủ. Nếu dùng Gemini, key được lưu trong trình duyệt như phiên bản gốc.

## Lưu trữ, đăng nhập và triển khai

Mặc định chỉ nghe trên `127.0.0.1`: dùng riêng trên máy. Dữ liệu bền được lưu trong `data/schedule.json`, bên ngoài thư mục `public/`. Bản triển khai này có **một không gian dữ liệu chung**; nhiều máy truy cập cùng máy chủ sẽ thấy cùng lịch. Lưu theo revision giúp chặn ghi đè khi có xung đột.

Sao chép `.env.example` thành `.env` để đổi cấu hình. Khi mở ra mạng (`HOST=0.0.0.0`), bắt buộc đặt `APP_PASSWORD` đủ mạnh. Trình duyệt sẽ hỏi tài khoản `APP_USER` và mật khẩu. Dùng HTTPS qua reverse proxy và đặt `APP_ORIGIN` thành domain HTTPS của ứng dụng. Mô hình đăng nhập hiện tại là một tài khoản chung, chưa có phân quyền theo người dùng; không tự động kế thừa đăng nhập ChatGPT/Sites.

Có thể chạy Docker trên máy chủ riêng:

```bash
docker build -t lichtruclv .
docker run -d --name lichtruclv -p 127.0.0.1:3000:3000 --env-file .env -e HOST=0.0.0.0 -e DATA_DIR=/app/data -v lichtruclv-data:/app/data lichtruclv
```

Đặt mật khẩu trong `.env` trước khi chạy Docker. Giữ volume và sao lưu thư mục dữ liệu; mất volume là mất lịch. Không chạy nhiều tiến trình cùng ghi một file dữ liệu. Khi cần phân quyền nhiều tài khoản hoặc nhiều máy chủ, thay lớp lưu trữ bằng cơ sở dữ liệu và bổ sung xác thực tương ứng.

**GitHub Pages chỉ phục vụ file tĩnh và không chạy API Node.js này.** Muốn lưu online phải triển khai máy chủ/hosting có Node.js và đĩa bền.

## GitHub và website Sites hiện tại

Repository là nơi sửa và quản lý mã nguồn của bản độc lập. `git push` lên GitHub **chưa tự cập nhật** website Sites hiện tại; hai nơi có quy trình triển khai riêng. Các thay đổi trong repository có thể chạy ngay trên máy hoặc triển khai lên máy chủ riêng. Khi muốn áp dụng trở lại Sites, cần chuyển thay đổi vào dự án Sites và xuất bản qua Sites.

Việc đưa mã lên GitHub không đổi quyền truy cập hoặc dữ liệu của website hiện tại. Không có đồng bộ lịch giữa hai bản; chuyển bằng sao lưu/khôi phục khi cần.

Xem [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) để sửa quy tắc.
