# Nhật ký dự án

Ghi mỗi buổi làm việc: ai làm gì, gặp vấn đề gì, sửa thế nào, câu hỏi thử và kết quả.

## 23/12/2026
- Tạo bộ khung dự án (xem docs/KHAI-BAO-HO-TRO.md).
- 12 kiểm thử tự động đạt. Trợ lý chưa có khóa AI nên báo "chưa được cấu hình".
- Phát triển thành bảo tàng số (bản 0.2.0), Claude thực hiện theo yêu cầu của giáo viên hướng dẫn.
- Phát hiện lỗi: trợ lý AI trên bản online trả lời "Dịch vụ AI báo lỗi (404)". Trang tài liệu của Google cho biết Gemini 2.5 chỉ còn mở cho người đã dùng gần đây. Cách sửa: đổi mô hình mặc định sang gemini-3.5-flash-lite.
- Phát hiện lỗi khi thử menu trên điện thoại: chạm vào mục con thì mở nhầm trang khác, vì menu tự thu lại trước khi nhận cú chạm. Đã sửa.
- 23 kiểm thử tự động đạt.
- Kiểm tra lại trợ lý AI: chia lỗi thành từng loại, đánh số nguồn, cảnh báo con số lạ, không gọi AI khi không có tư liệu. Đã gửi một khóa giả tới Google: trang báo "khóa không hợp lệ", nhật ký và phản hồi không chứa khóa.
- **Chưa làm được:** chưa nhận được câu trả lời thật nào từ Gemini với mô hình mới, vì môi trường làm việc không có khóa. Cần chạy trang `/kiem-thu-tro-ly` trên bản xem thử của Vercel rồi lưu biên bản vào đây.
- Thêm kho dữ liệu bốn trạng thái, schema, file mẫu, công cụ nhập hàng loạt và chuyên mục OCOP (chưa có dữ liệu).
- Bản đồ: thêm Đền Kỳ Cùng (điểm "Ky Cung Temple" trên OpenStreetMap). Không thêm Ải Chi Lăng vì chỉ thấy điểm của thị trấn và một tọa độ làm tròn; không thêm Chợ Kỳ Lừa vì chỉ thấy một điểm chợ không tên.
- Tìm lại 5 ảnh còn thiếu trên Wikimedia Commons và web: chỉ thấy ảnh báo chí, blog, không có giấy phép dùng lại. Để trống.
- 63 kiểm thử tự động đạt.
