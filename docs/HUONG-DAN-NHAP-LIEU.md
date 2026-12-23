# Hướng dẫn nhập liệu vào kho tri thức

Dành cho nhóm dự án và người hỗ trợ biên soạn (kể cả ChatGPT).

## 1. Dữ liệu đi qua bốn trạng thái

| Trạng thái | Thư mục trong `data/tri-thuc/<loại>/` | Ý nghĩa | Hiện trên trang, AI được dùng |
|---|---|---|---|
| Lưu nháp | `nhap` | Mới có ý tưởng hoặc còn thiếu trường | Không |
| Chưa kiểm chứng | `chua-kiem-chung` | Đủ nội dung và nguồn, chờ người đối chiếu | Không |
| Đã kiểm chứng | `da-kiem-chung` | Một người đã mở nguồn và đối chiếu từng thông tin | Không |
| Đã duyệt xuất bản | `da-duyet` | Người phụ trách cho phép đưa lên trang | Có, sau khi chạy lệnh xuất bản |

- Có hai loại dữ liệu: `di-san` (di sản, văn hóa, ẩm thực, nhân vật) và `ocop` (sản phẩm OCOP).
- File nhập chỉ được mang hai trạng thái đầu. Hai trạng thái sau chỉ có khi một người chạy lệnh chuyển trạng thái và ghi tên.
- 12 mục mẫu trong `src/data/places.json` vẫn hiện trên trang với nhãn "chưa kiểm chứng". Khi một mục đã duyệt có cùng `id` (ví dụ `ai-chi-lang`), nó thay mục mẫu đó.

**Lưu ý riêng tư:** GitHub đang báo repository ở chế độ công khai, nên cả bản nháp cũng có thể bị người ngoài đọc. Không ghi số điện thoại, địa chỉ nhà riêng hoặc thông tin cá nhân. Với học sinh, ghi vai trò hoặc bí danh, ví dụ "Người kiểm chứng 1".

## 2. File cần dùng

| File | Dùng để |
|---|---|
| `data/schema/di-san.schema.json` | Schema của mục di sản |
| `data/schema/ocop.schema.json` | Schema của sản phẩm OCOP |
| `data/mau/di-san.mau.json`, `data/mau/ocop.mau.json` | File mẫu để sao chép |

Một file nhập có dạng `{ "loai": "di-san", "muc": [ … ] }` hoặc `{ "loai": "ocop", "muc": [ … ] }`. Mỗi file chỉ chứa một loại.

File mẫu chỉ minh họa cấu trúc. Công cụ cố ý từ chối `id` bắt đầu bằng `vi-du-` và đường dẫn `example.org`, để dữ liệu ví dụ không lọt vào kho.

## 3. Các trường

**Chung cho hai loại**

| Trường | Bắt buộc | Ghi chú |
|---|---|---|
| `id` | Có | Chữ thường không dấu, nối bằng gạch ngang. Không đổi sau khi đã dùng |
| `name` | Có | Tên mục. Với OCOP là tên đúng theo quyết định |
| `status` | Có | `nhap` hoặc `chua-kiem-chung` |
| `preparedBy` | Có | Ai biên soạn, gồm cả công cụ AI: `["Nhóm dự án", "ChatGPT hỗ trợ"]` |
| `summary` | Khi không còn là nháp | 20 đến 300 ký tự |
| `details` | Khi không còn là nháp | Từ 40 ký tự; tối đa 5000 với di sản, 3000 với OCOP |
| `sources` | Khi không còn là nháp | Ít nhất một nguồn. Mỗi nguồn cần `type`, `title`, và có `url` hoặc có cả `publisher` và `year` |
| `aliases`, `tags`, `notes` | Không | `notes` là ghi chú nội bộ, không hiện trên trang |

Trường `supports` của nguồn cho biết nguồn đó chứng minh thông tin nào. Nên điền để người kiểm chứng làm nhanh hơn. Không tự điền trường `review`.

**Riêng cho `di-san`**

- `category` (bắt buộc): `danh-thang`, `di-tich`, `truyen-thuyet`, `le-hoi`, `van-hoa`, `am-thuc`, `dac-san`, `cach-lam`, `dan-ca`, `nghe-truyen-thong`, `nhan-vat`.
- `location` (không bắt buộc): `lat`, `lng`, `source`, `sourceUrl`. Không có nguồn tọa độ thì bỏ cả trường này.

**Riêng cho `ocop`** (bắt buộc khi không còn là nháp)

- `stars`: 3, 4 hoặc 5.
- `sector`: `thuc-pham`, `do-uong`, `duoc-lieu`, `thu-cong-my-nghe`, `sinh-vat-canh`, `du-lich`.
- `locality`: `commune` là xã, phường hiện nay; `formerDistrict` là huyện cũ nếu cần đối chiếu.
- `producer`: `name` và `type` (`hop-tac-xa`, `to-hop-tac`, `doanh-nghiep`, `trang-trai`, `ho-kinh-doanh`, `to-chuc-du-lich`).
- `certificate`: `decision`, `issuedBy`, `issuedAt`, `expiresAt`. Ngày ghi dạng `YYYY-MM-DD`.

Cách chia sao và nhóm sản phẩm theo Quyết định 26/2026/QĐ-TTg. Sản phẩm công nhận theo quy định cũ cần ghi đúng số quyết định và ngày hết hạn trên giấy chứng nhận.

## 4. Nhập hàng loạt

Làm trên máy có mã nguồn và Node.js 20 trở lên, đã chạy `npm install`.

```bash
# 1. Kiểm tra trước, không ghi gì
npm run tri-thuc -- nhap duong-dan/lo-01.json --thu

# 2. Nhập thật
npm run tri-thuc -- nhap duong-dan/lo-01.json

# 3. Xem số mục ở từng trạng thái
npm run tri-thuc -- thong-ke
```

- Có một mục lỗi thì cả lô không được ghi. Công cụ chỉ ra mục và trường bị lỗi để sửa.
- Mã đã có trong kho thì bị từ chối. Thêm `--ghi-de` nếu thật sự muốn thay.
- Nên chia lô 10 đến 20 mục để dễ kiểm chứng.

## 5. Kiểm chứng, duyệt và xuất bản

```bash
# Nháp đã đủ nội dung
npm run tri-thuc -- chuyen di-san/ma-muc chua-kiem-chung --nguoi "Người biên soạn 1"

# Đã mở từng nguồn và đối chiếu
npm run tri-thuc -- chuyen di-san/ma-muc da-kiem-chung --nguoi "Người kiểm chứng 1" --ghi-chu "Đã đối chiếu 3 nguồn"

# Người phụ trách cho phép công khai
npm run tri-thuc -- chuyen di-san/ma-muc da-duyet --nguoi "Người duyệt"

# Đưa các mục đã duyệt vào trang web
npm run tri-thuc -- xuat-ban
npm test
```

Sau đó commit và mở Pull Request. Trước khi chuyển sang "đã kiểm chứng", người kiểm chứng cần tự trả lời được:

1. Đã mở được nguồn và nguồn có đúng thông tin này không?
2. Từng năm, con số, tên người, tên đất có khớp không?
3. Có hai nguồn độc lập cho thông tin quan trọng hoặc gây tranh cãi không?
4. Câu chữ là tự viết, không chép nguyên văn từ nguồn?

ChatGPT, Claude hoặc Gemini không được tính là nguồn và không được đứng tên người kiểm chứng.

## 6. Câu lệnh gửi ChatGPT

Đính kèm file schema và file mẫu của đúng loại dữ liệu, rồi gửi:

```text
Bạn hỗ trợ biên soạn dữ liệu cho bảo tàng số về Lạng Sơn.
Hãy nghiên cứu các chủ đề sau: [danh sách chủ đề].

Trả về đúng một file JSON theo schema đính kèm, dạng { "loai": "...", "muc": [...] }.

Quy tắc:
1. Chỉ ghi thông tin có trong nguồn bạn đã mở được. Không suy đoán, không điền cho đủ.
2. Mỗi năm, con số, tên người, tên đất phải có nguồn. Ghi trong "supports" nguồn đó chứng minh thông tin nào.
3. Không tạo đường dẫn, tên sách, số trang hoặc số quyết định. Không tìm được thì bỏ trường đó và ghi vào "notes".
4. Mục đủ nội dung và nguồn: "status": "chua-kiem-chung". Còn thiếu: "status": "nhap".
   Không dùng trạng thái khác và không điền "review".
5. Các nguồn nói khác nhau thì ghi rõ khác ở đâu trong "notes".
6. Viết lại bằng lời của bạn, câu ngắn, không quảng cáo, không chép nguyên văn.
7. Không ghi số điện thoại, địa chỉ nhà riêng hoặc thông tin cá nhân.
8. "preparedBy" phải có "ChatGPT hỗ trợ".
9. Không thêm trường ngoài schema. Mỗi lần tối đa 15 mục.

Sau file JSON, liệt kê những điểm tôi cần tự kiểm tra lại.
```

Lưu câu lệnh và câu trả lời của ChatGPT làm bằng chứng cho bản khai báo hỗ trợ.
