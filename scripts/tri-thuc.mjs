// Công cụ quản lý kho tri thức. Xem docs/HUONG-DAN-NHAP-LIEU.md.
//   npm run tri-thuc -- kiem-tra [file.json]
//   npm run tri-thuc -- nhap file.json [--thu] [--ghi-de]
//   npm run tri-thuc -- chuyen <loai>/<ma> <trang-thai> --nguoi "Tên" [--ghi-chu "..."]
//   npm run tri-thuc -- xuat-ban
//   npm run tri-thuc -- thong-ke
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import addFormats from "ajv-formats";
import Ajv2020 from "ajv/dist/2020.js";

const KINDS = ["di-san", "ocop"];
const STATUSES = ["nhap", "chua-kiem-chung", "da-kiem-chung", "da-duyet"];
const LABEL = { nhap: "Lưu nháp", "chua-kiem-chung": "Chưa kiểm chứng", "da-kiem-chung": "Đã kiểm chứng", "da-duyet": "Đã duyệt xuất bản" };
const STORE = "data/tri-thuc";
const OUT = "src/data/xuat-ban";
const SCHEMA_DIR = join(dirname(fileURLToPath(import.meta.url)), "../data/schema");
const today = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" });

const readJson = (path) => JSON.parse(readFileSync(path, "utf8").replace(/^\ufeff/, ""));
const writeJson = (path, value) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
};
const stop = (message) => {
  console.error(message);
  process.exit(1);
};

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validators = Object.fromEntries(KINDS.map((k) => [k, ajv.compile(readJson(join(SCHEMA_DIR, `${k}.schema.json`)))]));

function explain(e) {
  const at = e.instancePath.slice(1).replaceAll("/", ".") || "mục";
  switch (e.keyword) {
    case "required": return `${at}: thiếu "${e.params.missingProperty}"`;
    case "additionalProperties": return `${at}: có trường lạ "${e.params.additionalProperty}"`;
    case "enum": return `${at}: chỉ nhận một trong các giá trị ${e.params.allowedValues.join(", ")}`;
    case "minLength": return `${at}: quá ngắn, cần ít nhất ${e.params.limit} ký tự`;
    case "maxLength": return `${at}: quá dài, tối đa ${e.params.limit} ký tự`;
    case "minItems": return `${at}: cần ít nhất ${e.params.limit} phần tử`;
    case "type": return `${at}: sai kiểu dữ liệu, cần ${e.params.type}`;
    case "format": return `${at}: sai định dạng ${e.params.format === "date" ? "ngày, cần YYYY-MM-DD" : e.params.format}`;
    case "pattern": return `${at}: sai định dạng`;
    case "minimum": case "maximum": return `${at}: nằm ngoài khoảng cho phép (${e.params.comparison} ${e.params.limit})`;
    case "anyOf": return `${at}: nguồn cần có url, hoặc có cả publisher và year`;
    case "if": return null;
    default: return `${at}: ${e.message}`;
  }
}

function errorsOf(kind, item) {
  const validate = validators[kind];
  const errors = [];
  if (!validate(item)) {
    const anyOf = new Set(validate.errors.filter((e) => e.keyword === "anyOf").map((e) => e.instancePath));
    for (const e of validate.errors) {
      // Lỗi con của anyOf chỉ lặp lại ý "nguồn cần có url…".
      if (e.schemaPath.includes("/anyOf/") && anyOf.has(e.instancePath)) continue;
      const text = explain(e);
      if (text) errors.push(text);
    }
  }
  const text = JSON.stringify(item);
  if (typeof item?.id === "string" && item.id.startsWith("vi-du-")) errors.push('id: mã "vi-du-" chỉ dùng cho file mẫu');
  if (/example\.(org|com)/.test(text)) errors.push("còn đường dẫn mẫu example.org, hãy thay bằng nguồn thật");
  if (item?.certificate?.issuedAt && item.certificate.expiresAt <= item.certificate.issuedAt) errors.push("certificate: ngày hết hạn phải sau ngày ban hành");
  return [...new Set(errors)];
}

function warningsOf(item) {
  const warnings = [];
  if (item.status !== "nhap" && item.sources?.length === 1) warnings.push("mới có một nguồn, nên có ít nhất hai nguồn độc lập");
  if (item.certificate?.expiresAt && item.certificate.expiresAt < today()) warnings.push("giấy chứng nhận OCOP đã hết hạn");
  if (item.review?.approvedBy && item.review.approvedBy === item.review.verifiedBy) warnings.push("người duyệt trùng người kiểm chứng");
  return warnings;
}

function loadStore() {
  const records = [];
  for (const kind of KINDS)
    for (const status of STATUSES) {
      const dir = join(STORE, kind, status);
      if (!existsSync(dir)) continue;
      for (const file of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) records.push({ kind, status, path: join(dir, file), file, item: readJson(join(dir, file)) });
    }
  return records;
}

function checkStore() {
  const records = loadStore();
  const problems = [];
  const seen = new Map();
  for (const r of records) {
    const errors = errorsOf(r.kind, r.item);
    if (r.item.status !== r.status) errors.push(`status là "${r.item.status}" nhưng file nằm trong thư mục "${r.status}"`);
    if (`${r.item.id}.json` !== r.file) errors.push(`tên file phải là ${r.item.id}.json`);
    if (seen.has(r.item.id)) errors.push(`mã "${r.item.id}" đã có ở ${seen.get(r.item.id)}`);
    seen.set(r.item.id, r.path);
    if (errors.length) problems.push({ where: r.path, errors });
  }
  return { records, problems };
}

function readBatch(path) {
  if (!path) stop("Thiếu tên file.");
  let batch;
  try {
    batch = readJson(path);
  } catch (e) {
    stop(`Không đọc được ${path}: ${e.message}`);
  }
  if (!KINDS.includes(batch.loai) || !Array.isArray(batch.muc)) stop(`${path}: cần có dạng { "loai": "di-san" hoặc "ocop", "muc": [ ... ] }`);
  return batch;
}

function checkBatch(batch) {
  const seen = new Set();
  return batch.muc.map((item, i) => {
    const errors = errorsOf(batch.loai, item);
    // Kiểm chứng và duyệt là việc của người, phải đi qua lệnh "chuyen".
    if (["da-kiem-chung", "da-duyet"].includes(item?.status)) errors.push('status: file nhập chỉ được dùng "nhap" hoặc "chua-kiem-chung"');
    if (item?.review) errors.push("review: không điền khi nhập, công cụ sẽ ghi khi chuyển trạng thái");
    if (seen.has(item?.id)) errors.push("id: trùng với mục khác trong cùng file");
    seen.add(item?.id);
    return { item, name: item?.id ?? `mục thứ ${i + 1}`, errors: [...new Set(errors)], warnings: warningsOf(item ?? {}) };
  });
}

function report(results) {
  for (const r of results) {
    for (const e of r.errors) console.log(`LỖI      ${r.name}: ${e}`);
    for (const w of r.warnings) console.log(`LƯU Ý    ${r.name}: ${w}`);
  }
}

const { values: opt, positionals } = parseArgs({
  allowPositionals: true,
  options: { thu: { type: "boolean" }, "ghi-de": { type: "boolean" }, nguoi: { type: "string" }, "ghi-chu": { type: "string" } },
});
const [command, ...args] = positionals;

const commands = {
  "kiem-tra"() {
    if (args[0]) {
      const results = checkBatch(readBatch(args[0]));
      report(results);
      const bad = results.filter((r) => r.errors.length).length;
      console.log(`${results.length} mục, ${results.length - bad} hợp lệ, ${bad} có lỗi.`);
      if (bad) process.exit(1);
      return;
    }
    const { records, problems } = checkStore();
    for (const p of problems) for (const e of p.errors) console.log(`LỖI      ${p.where}: ${e}`);
    for (const r of records) for (const w of warningsOf(r.item)) console.log(`LƯU Ý    ${r.path}: ${w}`);
    console.log(`Kho có ${records.length} mục, ${problems.length} mục có lỗi.`);
    if (problems.length) process.exit(1);
  },

  nhap() {
    const batch = readBatch(args[0]);
    const results = checkBatch(batch);
    const existing = new Map(loadStore().map((r) => [r.item.id, r]));
    for (const r of results) {
      const old = existing.get(r.item?.id);
      if (!old) continue;
      if (old.kind !== batch.loai) r.errors.push(`mã đã dùng cho loại ${old.kind}`);
      else if (["da-kiem-chung", "da-duyet"].includes(old.status)) r.errors.push(`đã có bản "${LABEL[old.status]}", hãy chuyển về "chua-kiem-chung" trước khi nhập bản mới`);
      else if (!opt["ghi-de"]) r.errors.push("đã có trong kho, thêm --ghi-de nếu muốn thay");
    }
    report(results);
    const bad = results.filter((r) => r.errors.length).length;
    // Có một lỗi thì không ghi mục nào, để kho không ở trạng thái dở dang.
    if (bad) stop(`Chưa nhập mục nào: ${bad} trên ${results.length} mục có lỗi.`);
    if (opt.thu) return console.log(`Thử xong: ${results.length} mục hợp lệ, chưa ghi vào kho.`);
    for (const { item } of results) {
      const old = existing.get(item.id);
      if (old) rmSync(old.path);
      // Giữ lịch sử chuyển trạng thái của bản cũ.
      const review = old?.item.review;
      writeJson(join(STORE, batch.loai, item.status, `${item.id}.json`), review ? { ...item, review } : item);
    }
    console.log(`Đã nhập ${results.length} mục vào kho ${batch.loai}.`);
  },

  chuyen() {
    const [ref, to] = args;
    const by = opt.nguoi?.trim();
    if (!ref || !STATUSES.includes(to) || !by) stop(`Cách dùng: chuyen <loai>/<ma> <${STATUSES.join("|")}> --nguoi "Tên"`);
    const record = loadStore().find((r) => `${r.kind}/${r.item.id}` === ref);
    if (!record) stop(`Không thấy "${ref}" trong kho.`);
    const from = record.status;
    const step = STATUSES.indexOf(to) - STATUSES.indexOf(from);
    if (step === 0) stop(`"${ref}" đang ở trạng thái ${LABEL[to]}.`);
    if (step > 1) stop(`Phải đi từng bước. Bước tiếp theo của "${ref}" là ${STATUSES[STATUSES.indexOf(from) + 1]}.`);
    const { verifiedBy, verifiedAt, approvedBy, approvedAt, history = [] } = record.item.review ?? {};
    const review = { history: [...history, { at: today(), from, to, by, ...(opt["ghi-chu"] && { note: opt["ghi-chu"] }) }] };
    const level = STATUSES.indexOf(to);
    if (level >= 2) Object.assign(review, step > 0 && to === "da-kiem-chung" ? { verifiedBy: by, verifiedAt: today() } : { verifiedBy, verifiedAt });
    if (level >= 3) Object.assign(review, to === "da-duyet" ? { approvedBy: by, approvedAt: today() } : { approvedBy, approvedAt });
    const item = { ...record.item, status: to, review };
    const errors = errorsOf(record.kind, item);
    if (errors.length) stop(`Chưa chuyển được "${ref}":\n${errors.map((e) => `- ${e}`).join("\n")}`);
    writeJson(join(STORE, record.kind, to, record.file), item);
    rmSync(record.path);
    for (const w of warningsOf(item)) console.log(`LƯU Ý    ${ref}: ${w}`);
    console.log(`${ref}: ${LABEL[from]} → ${LABEL[to]}.${from === "da-duyet" || to === "da-duyet" ? " Chạy lệnh xuat-ban để cập nhật trang web." : ""}`);
  },

  "xuat-ban"() {
    const { records, problems } = checkStore();
    if (problems.length) stop(`Kho có ${problems.length} mục lỗi. Chạy lệnh kiem-tra để xem.`);
    for (const kind of KINDS) {
      // Bỏ ghi chú nội bộ, tên người và lịch sử duyệt khỏi dữ liệu đưa lên trang.
      const muc = records
        .filter((r) => r.kind === kind && r.status === "da-duyet")
        .map(({ item: { status, preparedBy, notes, review, ...rest } }) => ({ aliases: [], tags: [], ...rest }));
      writeJson(join(OUT, `${kind}.json`), { muc });
      console.log(`${kind}: xuất bản ${muc.length} mục.`);
    }
  },

  "thong-ke"() {
    const records = loadStore();
    for (const kind of KINDS) console.log(`${kind}: ${STATUSES.map((s) => `${LABEL[s]} ${records.filter((r) => r.kind === kind && r.status === s).length}`).join(", ")}`);
  },
};

if (!Object.hasOwn(commands, command ?? "")) stop(`Lệnh: ${Object.keys(commands).join(", ")}. Xem docs/HUONG-DAN-NHAP-LIEU.md.`);
commands[command]();
