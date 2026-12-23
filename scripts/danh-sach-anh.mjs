// Tạo danh sách quản lý nguồn và bản quyền hình ảnh từ src/data/images.json.
// Chạy: npm run anh:danh-sach
import { createHash } from "node:crypto";
import { readFileSync, statSync, writeFileSync } from "node:fs";

const { images } = JSON.parse(readFileSync("src/data/images.json", "utf8"));
const { places } = JSON.parse(readFileSync("src/data/places.json", "utf8"));
const nameOf = (id) => places.find((p) => p.id === id)?.name ?? "Ảnh cảnh quan, dùng cho trang chủ hoặc đầu trang";

for (const i of images) {
  const sha = createHash("sha256").update(readFileSync(`public/images/${i.file}`)).digest("hex");
  if (sha !== i.sha256) throw new Error(`${i.file}: mã SHA-256 không khớp. File ảnh đã đổi, hãy cập nhật images.json.`);
}

const columns = [
  ["STT", (_, n) => n + 1],
  ["File", (i) => i.file],
  ["Nội dung ảnh", (i) => i.alt],
  ["Mục trong bảo tàng", (i) => nameOf(i.placeId)],
  ["Tác giả", (i) => i.author],
  ["Giấy phép", (i) => i.license],
  ["Địa chỉ giấy phép", (i) => i.licenseUrl],
  ["Trang nguồn", (i) => i.sourceUrl],
  ["File gốc", (i) => i.originalUrl],
  ["Thời điểm chụp", (i) => i.takenAt],
  ["Ngày tải", (i) => i.downloadedAt],
  ["Đã chỉnh sửa", (i) => i.changes],
  ["Lưu ý", (i) => i.note ?? ""],
  ["Kích thước", (i) => `${i.width}x${i.height}, ${Math.round(statSync(`public/images/${i.file}`).size / 1000)} KB`],
  ["SHA-256", (i) => i.sha256],
  ["Học sinh đã đối chiếu (ký tên, ngày)", () => ""],
];
const cell = (v) => `"${String(v).replaceAll('"', '""')}"`;
const rows = [columns.map(([h]) => h), ...images.map((i, n) => columns.map(([, get]) => get(i, n)))];
// BOM để Excel đọc đúng tiếng Việt.
writeFileSync("docs/danh-sach-anh.csv", "\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n");

const missing = places.filter((p) => !images.some((i) => i.placeId === p.id));
writeFileSync("docs/QUAN-LY-HINH-ANH.md", `# Quản lý nguồn và bản quyền hình ảnh

File này do \`npm run anh:danh-sach\` tạo từ \`src/data/images.json\`, không sửa tay. Bản mở bằng Excel: [danh-sach-anh.csv](danh-sach-anh.csv).

Tổng số ảnh: ${images.length}. Mục đã có ảnh: ${places.length - missing.length}/${places.length}.

| STT | File | Nội dung ảnh | Tác giả | Giấy phép | Nguồn | Ngày tải | Đã chỉnh sửa |
|---|---|---|---|---|---|---|---|
${images.map((i, n) => `| ${n + 1} | ${i.file} | ${i.alt}${i.note ? `. ${i.note}` : ""} | ${i.author} | [${i.license}](${i.licenseUrl}) | [Trang nguồn](${i.sourceUrl}) | ${i.downloadedAt} | ${i.changes} |`).join("\n")}

## Mục chưa có ảnh
${missing.map((p) => `- ${p.name}`).join("\n") || "Không còn mục nào."}

## Quy tắc thêm ảnh
1. Ảnh phải đúng đối tượng. Không lấy ảnh nơi khác thay thế.
2. Chỉ dùng ảnh nhóm tự chụp, ảnh được tác giả cho phép bằng văn bản, hoặc ảnh có giấy phép cho tái sử dụng.
3. Chuyển sang WebP, đặt vào \`public/images\`, khai báo đủ các trường trong \`src/data/images.json\`.
4. Chạy \`npm run anh:danh-sach\` rồi \`npm test\`.
5. Giấy phép CC BY và CC BY-SA yêu cầu ghi tên tác giả, dẫn giấy phép và nêu việc chỉnh sửa. Trang web hiện các thông tin này cạnh ảnh lớn và ở trang /nguon-tu-lieu. Ảnh CC BY-SA đã chỉnh sửa vẫn giữ nguyên giấy phép đó.
`);
console.log(`Đã ghi ${images.length} ảnh. Còn ${missing.length} mục chưa có ảnh.`);
