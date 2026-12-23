# DISCOVER LẠNG SƠN AI

*Số hóa di sản – Lan tỏa bản sắc – Kết nối tương lai*

Bảo tàng số mở về văn hóa, lịch sử, thiên nhiên, ẩm thực và di sản Lạng Sơn, có trợ lý AI trả lời dựa trên tư liệu của bảo tàng.
Sản phẩm dự thi **Zenius National Championship 2026–2027, Bảng A – AI Innovation**.

## AI nằm ở đâu trong sản phẩm
Thể lệ Bảng A yêu cầu AI phải là chức năng cốt lõi. Ở đây AI là trang **Hỏi trợ lý AI** (`/tro-ly`). Mỗi câu hỏi đi qua 3 bước:

1. **Tìm dữ liệu** (`src/lib/search.ts`): tìm trong kho tư liệu (`src/lib/knowledge.ts`) các mục liên quan đến câu hỏi. Có bỏ dấu tiếng Việt, đếm từ trùng và tính điểm. Không tìm thấy thì báo chưa có thông tin, không gọi AI.
2. **Tạo lời dặn cho AI** (`src/lib/prompt.ts`): AI chỉ được trả lời dựa trên các mục vừa tìm được, không được bịa. Mục chưa kiểm chứng nguồn phải được nhắc rõ.
3. **Gọi AI Gemini** (`src/lib/chat.ts`), rồi kiểm tra trích dẫn và con số (`src/lib/grounding.ts`), hiển thị câu trả lời kèm các mục đã dẫn.

Cách làm này gọi là RAG (tìm dữ liệu rồi mới sinh câu trả lời). Nó giúp AI bớt bịa đặt.

## Chạy trên máy
Cần Node.js 20 trở lên.
```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
# Mở .env.local, dán khóa Gemini vào GEMINI_API_KEY
npm run dev                  # mở http://localhost:3000
```
Nếu chưa có khóa, trang vẫn chạy. Trợ lý sẽ báo rõ "chưa được cấu hình", không trả lời giả.

## Kiểm thử
```bash
npm test          # kiểm thử tìm kiếm, xử lý câu hỏi, giới hạn tần suất
npm run typecheck
npm run build
```
GitHub Actions tự chạy các lệnh này mỗi khi đẩy code lên.

Kiểm thử với AI thật: mở `/kiem-thu-tro-ly` trên bản đã có khóa, bấm **Chạy kiểm thử**, tải biên bản và lưu làm bằng chứng.

## Đưa lên mạng (Vercel)
1. Vào vercel.com, chọn **Add New → Project**, rồi chọn repository `discover-langson-ai`.
2. Ở mục **Environment Variables**, thêm `GEMINI_API_KEY`. Chọn cả Production và Preview để bản xem thử cũng dùng được AI. Không cần đặt `AI_MODEL` (mặc định `gemini-3.5-flash-lite`); nếu đặt thì giá trị đó được ưu tiên. Có thể thêm `NEXT_PUBLIC_CONTACT_EMAIL`, hộp thư chung nhận đóng góp (địa chỉ này hiện công khai).
3. Bấm **Deploy**.

## Bảo mật và an toàn
- Khóa AI chỉ đọc ở máy chủ. Tuyệt đối không đưa lên GitHub, không đặt tên bắt đầu bằng `NEXT_PUBLIC_`.
- Không có tài khoản, không lưu câu hỏi, không thu thập thông tin cá nhân.
- Mỗi địa chỉ IP được hỏi tối đa 10 câu/phút, để không dùng hết hạn mức miễn phí.
- API chỉ nhận yêu cầu gửi từ chính trang web.

## Thêm nội dung
| Muốn thêm | Sửa file | Ghi chú |
|---|---|---|
| Món ăn, địa điểm, lễ hội, nhân vật, sản phẩm OCOP | Nhập bằng `npm run tri-thuc` | Đọc `docs/HUONG-DAN-NHAP-LIEU.md` |
| Sửa 12 mục mẫu ban đầu | `src/data/places.json` | Ghi `sources` rồi mới đổi `verified` thành `true` |
| Chủ đề, menu con | `src/data/sections.ts` | Menu và trang tự cập nhật |
| Ảnh | `public/images`, `src/data/images.json` | Đọc quy tắc trong `docs/QUAN-LY-HINH-ANH.md` |
| Vị trí trên bản đồ | `src/data/locations.json` | Phải có nguồn tọa độ |
| Mục nổi bật ở trang chủ | `src/data/home.ts` | |

## Việc của nhóm
- [ ] Kiểm chứng từng mục trong `src/data/places.json`, ghi nguồn vào `sources`, đổi `verified` thành `true`.
- [ ] Bổ sung mục mới: món ăn, lễ hội, làng nghề, địa danh ở địa phương mình.
- [ ] Ghi nhật ký vào `docs/NHAT-KY.md` và khai báo hỗ trợ vào `docs/KHAI-BAO-HO-TRO.md`.
- [ ] Thử hỏi nhiều kiểu câu, ghi lại câu AI trả lời sai, rồi sửa dữ liệu hoặc lời dặn.

## Cấu trúc
```
src/data/places.json      12 mục mẫu ban đầu
src/data/xuat-ban/        Mục đã duyệt, do công cụ tạo ra
data/tri-thuc/            Kho làm việc, chia bốn trạng thái
data/schema, data/mau     Schema và file mẫu
scripts/tri-thuc.mjs      Kiểm tra, nhập, chuyển trạng thái, xuất bản
src/lib/search.ts         Tìm dữ liệu liên quan
src/lib/prompt.ts         Lời dặn cho AI
src/lib/chat.ts           Xử lý câu hỏi, gọi AI
src/lib/rate-limit.ts     Giới hạn số câu hỏi
src/lib/quiz.ts           Tạo câu đố từ dữ liệu
src/data/sections.ts      Các khu, chủ đề và menu
src/components/layout     Menu, chân trang
src/components/home       Từng phần của trang chủ
src/components/shared     Thẻ, ảnh, đầu trang dùng chung
src/components/map        Bản đồ (Leaflet, OpenStreetMap)
src/components/learn      Trò chơi, thẻ ghi nhớ
src/app/ocop              Chuyên mục OCOP
src/app/kiem-thu-tro-ly   Trang kiểm thử trợ lý AI
src/app/api/chat/route.ts Cổng API của trợ lý
src/app/...               Các trang của bảo tàng
tests/                    Kiểm thử tự động
```
