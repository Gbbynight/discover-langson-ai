# Nhật ký dự án

Ghi mỗi buổi làm việc: ai làm gì, gặp vấn đề gì, sửa thế nào, câu hỏi thử và kết quả.

## 23/12/2026
- Tạo bộ khung dự án (xem docs/KHAI-BAO-HO-TRO.md).
- 12 kiểm thử tự động đạt. Trợ lý chưa có khóa AI nên báo "chưa được cấu hình".
- Phát triển thành bảo tàng số (bản 0.2.0), Claude thực hiện theo yêu cầu của giáo viên hướng dẫn.
- Phát hiện lỗi: trợ lý AI trên bản online trả lời "Dịch vụ AI báo lỗi (404)". Trang tài liệu của Google cho biết Gemini 2.5 chỉ còn mở cho người đã dùng gần đây. Cách sửa: đổi mô hình mặc định sang gemini-3.5-flash-lite.
- Phát hiện lỗi khi thử menu trên điện thoại: chạm vào mục con thì mở nhầm trang khác, vì menu tự thu lại trước khi nhận cú chạm. Đã sửa.
- 23 kiểm thử tự động đạt.
