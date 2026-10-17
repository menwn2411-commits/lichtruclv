# Cấu trúc và điểm sửa chính

| File / hàm | Vai trò |
| --- | --- |
| `public/index.html` | Khung trang, thanh công cụ |
| `public/app.css` | Màu, lưới tuần, giao diện và hộp thoại |
| `public/app.js` / `POS` | Danh mục vị trí, vị trí có S/C và ngày áp dụng ANA |
| `S.staff`, `S.assign`, `S.duty`, `S.leave` | Nhân sự, ô PCCV, trực theo ngày và đơn nghỉ |
| `viol`, `eligibleForSlot`, `cands` | Quy tắc vắng mặt, xung đột và danh sách ứng viên |
| `place`, `reorderInSlot`, `removePerson` | Gán, đổi thứ tự, gỡ người |
| `assignmentNotes`, `assignmentLabel` | Ghi chú theo ô/người và hậu tố giờ ca gãy |
| `gayIDs`, `postDutyIDs` | Tua thực tế T−2, T−1; ca gãy từ tháng 11/2026 |
| `submitLeave`, `approveLeave`, `leaveCredit` | Đơn nghỉ, xử lý đúng buổi và tính công |
| `pngRows`, `singlePCCVImage`, `dutyImageRows` | Dữ liệu và bố cục PNG |
| `cloudData`, `flushCloud`, `startCloud` | Tải/lưu API, revision và xung đột |
| `server/index.mjs` | API JSON, đăng nhập Basic, ghi file nguyên tử |

Mã giữ định dạng backup `lichxn2` version 1 để khôi phục dữ liệu từ Sites. Các ID nhân sự là tham chiếu; không đổi ID của người đã có lịch. `S.assign` dùng khóa `YYYY-MM-DD|position|S/C/X`, giá trị là mảng ID **có thứ tự**. Ghi chú nằm riêng để không phá định dạng cũ.

Quy tắc nghiệp vụ đang giữ nguyên thời điểm áp dụng tháng 11/2026. Đổi hàm `NEWM` nếu tổ chức khác cần mốc áp dụng khác. Quy tắc được kiểm tra trong gợi ý và cảnh báo; kiêm nhiệm thủ công là cảnh báo mềm. Các ngày chốt cần mở chốt trước khi sửa.

Trình duyệt giữ bản dự phòng trong localStorage. Máy chủ là nguồn lưu online khi kết nối thành công. Không dùng file mã nguồn để chứa dữ liệu vận hành.
