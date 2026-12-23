# Danh sách thay đổi

## 0.2.0 (23/12/2026, Pull Request 1, chưa gộp)

### Trợ lý AI
- Mặc định dùng `gemini-3.5-flash-lite`. Khi mô hình không dùng được hoặc quá tải, thử `gemini-3.1-flash-lite`.
- Báo riêng từng lỗi: chưa có khóa, khóa sai, hết hạn mức, mô hình không dùng được, quá tải, hết thời gian, mất kết nối. Nhật ký máy chủ chỉ ghi mã lỗi.
- Không tìm thấy tư liệu thì trả lời "chưa có thông tin", không gọi AI.
- Câu trả lời đánh số nguồn theo từng mục; trích dẫn mục không được cung cấp bị bỏ. Con số không có trong tư liệu được cảnh báo.
- Trang `/kiem-thu-tro-ly` chạy 9 câu hỏi thật và tải biên bản. `/api/trang-thai` cho biết cấu hình, không cho biết khóa.

### Kho tri thức và OCOP
- Bốn trạng thái dữ liệu, schema JSON, file mẫu, công cụ `npm run tri-thuc`. Xem `docs/HUONG-DAN-NHAP-LIEU.md`.
- Chuyên mục "OCOP và Đặc sản Xứ Lạng" (`/ocop`), lọc theo số sao, địa phương, ngành hàng, chủ thể. Chưa có dữ liệu.
- Thêm các chủ đề chờ tư liệu: nhân vật, cách làm món ăn, dân ca, nghề truyền thống.

### Giao diện, bản đồ, hình ảnh
- Bộ nhận diện, menu 8 mục, trang chủ mới, các trang ẩm thực, văn hóa, bản đồ, học tập, giới thiệu, nguồn tư liệu, đóng góp.
- 12 ảnh có giấy phép và bản đồ 6 điểm có nguồn tọa độ (thêm Đền Kỳ Cùng).

### Không thay đổi
- `src/data/places.json`: giữ nguyên 12 mục, tất cả vẫn là "chưa kiểm chứng".

## 0.1.0 (23/12/2026)
- Bộ khung ban đầu: trang chủ, Khám phá, trợ lý AI, 12 mục dữ liệu mẫu.
