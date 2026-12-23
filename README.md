# Discover Lang Son AI – Khám phá Xứ Lạng

Trợ lý AI giới thiệu danh thắng, di tích, lễ hội và ẩm thực Lạng Sơn.
Sản phẩm dự thi **Zenius National Championship 2026–2027, Bảng A – AI Innovation**.

## AI nằm ở đâu trong sản phẩm
Thể lệ Bảng A yêu cầu AI phải là chức năng cốt lõi. Ở đây AI là trang **Hỏi trợ lý AI** (`/tro-ly`). Mỗi câu hỏi đi qua 3 bước:

1. **Tìm dữ liệu** (`src/lib/search.ts`): tìm trong `src/data/places.json` các mục liên quan đến câu hỏi. Có bỏ dấu tiếng Việt, đếm từ trùng và tính điểm.
2. **Tạo lời dặn cho AI** (`src/lib/prompt.ts`): AI chỉ được trả lời dựa trên các mục vừa tìm được, không được bịa. Mục chưa kiểm chứng nguồn phải được nhắc rõ.
3. **Gọi AI Gemini** (`src/lib/chat.ts`), rồi hiển thị câu trả lời kèm các mục dữ liệu đã dùng.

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

## Đưa lên mạng (Vercel)
1. Vào vercel.com, chọn **Add New → Project**, rồi chọn repository `discover-langson-ai`.
2. Ở mục **Environment Variables**, thêm `GEMINI_API_KEY` (và `AI_MODEL` nếu cần).
3. Bấm **Deploy**.

## Bảo mật và an toàn
- Khóa AI chỉ đọc ở máy chủ. Tuyệt đối không đưa lên GitHub, không đặt tên bắt đầu bằng `NEXT_PUBLIC_`.
- Không có tài khoản, không lưu câu hỏi, không thu thập thông tin cá nhân.
- Mỗi địa chỉ IP được hỏi tối đa 10 câu/phút, để không dùng hết hạn mức miễn phí.
- API chỉ nhận yêu cầu gửi từ chính trang web.

## Việc của nhóm
- [ ] Kiểm chứng từng mục trong `src/data/places.json`, ghi nguồn vào `sources`, đổi `verified` thành `true`.
- [ ] Bổ sung mục mới: món ăn, lễ hội, làng nghề, địa danh ở địa phương mình.
- [ ] Ghi nhật ký vào `docs/NHAT-KY.md` và khai báo hỗ trợ vào `docs/KHAI-BAO-HO-TRO.md`.
- [ ] Thử hỏi nhiều kiểu câu, ghi lại câu AI trả lời sai, rồi sửa dữ liệu hoặc lời dặn.

## Cấu trúc
```
src/data/places.json      Dữ liệu (nhóm biên soạn)
src/lib/search.ts         Tìm dữ liệu liên quan
src/lib/prompt.ts         Lời dặn cho AI
src/lib/chat.ts           Xử lý câu hỏi, gọi AI
src/lib/rate-limit.ts     Giới hạn số câu hỏi
src/app/api/chat/route.ts Cổng API của trợ lý
src/app/...               Các trang: Trang chủ, Khám phá, Trợ lý
tests/                    Kiểm thử tự động
```
