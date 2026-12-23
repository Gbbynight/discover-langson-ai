# Khai báo hỗ trợ (AI và bên thứ ba)

Thể lệ yêu cầu khai báo trung thực mọi hỗ trợ từ AI và từ người khác. Nhóm phải lưu nhật ký, phiên bản, câu lệnh (prompt), mã nguồn và bằng chứng kiểm thử, và phải tự giải thích được sản phẩm.

| Ngày | Công cụ / người hỗ trợ | Hỗ trợ việc gì | Phần nhóm tự làm / tự kiểm tra |
|---|---|---|---|
| 23/12/2026 | Claude (Anthropic), theo yêu cầu của giáo viên hướng dẫn | Tạo bộ khung mã ban đầu: các trang, tìm kiếm, gọi Gemini, kiểm thử; soạn 12 mục dữ liệu mẫu (chưa kiểm chứng) | (Nhóm điền) |
| 23/12/2026 | Claude (Anthropic), theo yêu cầu của giáo viên hướng dẫn | Soạn phiếu kiểm chứng 12 mục dữ liệu | (Nhóm điền) |
| 23/12/2026 | Claude (Anthropic), theo yêu cầu của giáo viên hướng dẫn | Phát triển trang web thành bảo tàng số: menu, trang chủ, các trang chủ đề, bản đồ, trò chơi, trang đóng góp; tìm ảnh có giấy phép và lập danh sách bản quyền; đổi mô hình Gemini; viết thêm kiểm thử. Không thêm hoặc sửa dữ kiện trong `places.json` | (Nhóm điền) |
| 23/12/2026 | Claude (Anthropic), theo yêu cầu của giáo viên hướng dẫn | Kiểm tra và sửa trợ lý AI (xử lý lỗi, trích dẫn, trang kiểm thử); kho dữ liệu bốn trạng thái, schema, công cụ nhập; chuyên mục OCOP chưa có dữ liệu; soạn hướng dẫn, nhật ký và danh sách thay đổi | (Nhóm điền) |
| (Điền khi bắt đầu dùng) | ChatGPT (OpenAI) | Dự kiến hỗ trợ nghiên cứu, biên soạn kho tri thức và bộ dữ liệu OCOP | (Nhóm điền) |
| | Google Gemini (qua API) | Sinh câu trả lời cho người dùng khi chạy sản phẩm | |

## Thư viện và dịch vụ dùng trong sản phẩm
- Next.js, React, Tailwind CSS, Zod, Vitest, Ajv (mã nguồn mở)
- Leaflet (mã nguồn mở) và bản đồ nền OpenStreetMap
- Phông chữ Playfair Display và Be Vietnam Pro (giấy phép SIL OFL)
- Ảnh từ Wikimedia Commons: xem docs/QUAN-LY-HINH-ANH.md
- Google Gemini API: mô hình AI sinh câu trả lời
- Vercel: lưu trữ website
