import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ocopToKnowledge } from "@/lib/knowledge";
import { filterOcop, PRODUCER_LABEL, SECTOR_LABEL } from "@/lib/ocop";
import { CATEGORY_LABEL, mergePlaces, PLACES } from "@/lib/places";
import { formatSource, type HeritageRecord, type OcopRecord } from "@/lib/records";

// Dữ liệu trong file này chỉ để kiểm thử, không xuất hiện trên trang.
const source = { type: "sach", title: "Sách kiểm thử", publisher: "NXB Thử", year: 2020, page: "5" };
const heritage = { id: "muc-thu", name: "Mục thử", category: "le-hoi", summary: "Tóm tắt dùng để kiểm thử công cụ.", details: "Nội dung dùng để kiểm thử công cụ nhập liệu, không phải tư liệu thật.", sources: [source], status: "chua-kiem-chung", preparedBy: ["Kiểm thử"], notes: "ghi chú nội bộ" };
const product = {
  id: "san-pham-thu", name: "Sản phẩm thử", stars: 4, sector: "thuc-pham", locality: { commune: "Xã Thử" }, producer: { name: "HTX Thử", type: "hop-tac-xa" },
  certificate: { decision: "Số 1", issuedBy: "Cơ quan thử", issuedAt: "2026-01-01", expiresAt: "2029-01-01" },
  summary: "Tóm tắt dùng để kiểm thử công cụ.", details: "Nội dung dùng để kiểm thử công cụ nhập liệu, không phải tư liệu thật.", sources: [source], status: "chua-kiem-chung", preparedBy: ["Kiểm thử"],
};

let dir: string;
const run = (...args: string[]) => {
  const r = spawnSync(process.execPath, [resolve("scripts/tri-thuc.mjs"), ...args], { cwd: dir, encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr };
};
const batch = (loai: string, ...muc: object[]) => {
  const path = join(dir, "lo.json");
  writeFileSync(path, JSON.stringify({ loai, muc }));
  return path;
};
const store = (path: string) => join(dir, "data/tri-thuc", path);

beforeEach(() => { dir = mkdtempSync(join(tmpdir(), "tri-thuc-")); });
afterEach(() => rmSync(dir, { recursive: true, force: true }));

describe("công cụ kho tri thức", () => {
  it("đi đủ các bước: nhập, kiểm chứng, duyệt, xuất bản", () => {
    expect(run("nhap", batch("di-san", heritage), "--thu").out).toContain("chưa ghi vào kho");
    expect(existsSync(store("di-san/chua-kiem-chung/muc-thu.json"))).toBe(false);
    expect(run("nhap", batch("di-san", heritage)).code).toBe(0);

    expect(run("chuyen", "di-san/muc-thu", "da-duyet", "--nguoi", "Người A").out).toContain("từng bước");
    expect(run("chuyen", "di-san/muc-thu", "da-kiem-chung").code).toBe(1);
    expect(run("chuyen", "di-san/muc-thu", "da-kiem-chung", "--nguoi", "Người A").code).toBe(0);
    run("xuat-ban");
    expect(readFileSync(join(dir, "src/data/xuat-ban/di-san.json"), "utf8")).not.toContain("muc-thu");

    expect(run("chuyen", "di-san/muc-thu", "da-duyet", "--nguoi", "Người B").code).toBe(0);
    expect(run("xuat-ban").code).toBe(0);
    const out = readFileSync(join(dir, "src/data/xuat-ban/di-san.json"), "utf8");
    expect(JSON.parse(out).muc).toHaveLength(1);
    expect(out).not.toMatch(/ghi chú nội bộ|review|preparedBy/);
    expect(existsSync(store("di-san/chua-kiem-chung/muc-thu.json"))).toBe(false);
  });

  it("một mục lỗi thì không nhập mục nào", () => {
    const r = run("nhap", batch("di-san", heritage, { ...heritage, id: "muc-hai", sources: [] }));
    expect(r.code).toBe(1);
    expect(r.out).toContain("muc-hai: sources: cần ít nhất 1 phần tử");
    expect(existsSync(store("di-san"))).toBe(false);
  });

  it.each([
    ["tự nhận đã kiểm chứng", { status: "da-duyet" }, "file nhập chỉ được dùng"],
    ["trường lạ", { gia: 1 }, "trường lạ"],
    ["loại sai", { category: "abc" }, "chỉ nhận một trong"],
    ["nguồn không tra lại được", { sources: [{ type: "sach", title: "Sách" }] }, "nguồn cần có url"],
    ["đường dẫn mẫu", { sources: [{ ...source, url: "https://example.org/x" }] }, "đường dẫn mẫu"],
  ])("từ chối: %s", (_, patch, message) => {
    const r = run("kiem-tra", batch("di-san", { ...heritage, ...patch }));
    expect(r.code).toBe(1);
    expect(r.out).toContain(message);
  });

  it("bản nháp được thiếu nội dung; trùng mã phải có --ghi-de và không đè bản đã kiểm chứng", () => {
    const draft = { id: "muc-thu", name: "Mục thử", category: "le-hoi", status: "nhap", preparedBy: ["Người A"] };
    expect(run("nhap", batch("di-san", draft)).code).toBe(0);
    expect(run("nhap", batch("di-san", heritage)).code).toBe(1);
    expect(run("nhap", batch("di-san", heritage), "--ghi-de").code).toBe(0);
    expect(existsSync(store("di-san/nhap/muc-thu.json"))).toBe(false);
    run("chuyen", "di-san/muc-thu", "da-kiem-chung", "--nguoi", "Người A");
    expect(run("nhap", batch("di-san", heritage), "--ghi-de").out).toContain("đã có bản");
  });

  it("OCOP: chỉ nhận 3 đến 5 sao, mã không trùng với di sản", () => {
    expect(run("kiem-tra", batch("ocop", product)).code).toBe(0);
    expect(run("kiem-tra", batch("ocop", { ...product, stars: 2 })).code).toBe(1);
    run("nhap", batch("di-san", heritage));
    expect(run("nhap", batch("ocop", { ...product, id: "muc-thu" })).out).toContain("mã đã dùng");
  });
});

describe("kho trong repository", () => {
  it("không có lỗi và dữ liệu xuất bản khớp với kho", () => {
    const check = spawnSync(process.execPath, ["scripts/tri-thuc.mjs", "kiem-tra"], { encoding: "utf8" });
    expect(check.status, check.stdout).toBe(0);
    for (const kind of ["di-san", "ocop"]) {
      const committed = readFileSync(`src/data/xuat-ban/${kind}.json`, "utf8");
      const approved = spawnSync(process.execPath, ["-e", `const fs=require("fs"),d="data/tri-thuc/${kind}/da-duyet";console.log(JSON.stringify(fs.readdirSync(d).filter(f=>f.endsWith(".json")).sort().map(f=>f.slice(0,-5))))`], { encoding: "utf8" });
      expect(JSON.parse(committed).muc.map((m: { id: string }) => m.id)).toEqual(JSON.parse(approved.stdout));
    }
  });
  it("schema và mã nguồn dùng chung danh sách loại", () => {
    const read = (k: string) => JSON.parse(readFileSync(`data/schema/${k}.schema.json`, "utf8")).properties;
    expect(read("di-san").category.enum).toEqual(expect.arrayContaining(Object.keys(CATEGORY_LABEL)));
    expect(read("di-san").category.enum).toHaveLength(Object.keys(CATEGORY_LABEL).length);
    expect(read("ocop").sector.enum).toEqual(Object.keys(SECTOR_LABEL));
    expect(read("ocop").producer.properties.type.enum).toEqual(Object.keys(PRODUCER_LABEL));
  });
});

describe("đưa dữ liệu đã duyệt lên trang", () => {
  it("mục đã duyệt thay mục mẫu cùng mã, không mất mục nào", () => {
    const records = [{ ...heritage, id: PLACES[0].id, aliases: [], tags: [] }, { ...heritage, aliases: [], tags: [] }] as unknown as HeritageRecord[];
    const merged = mergePlaces(PLACES, records);
    expect(merged).toHaveLength(PLACES.length + 1);
    expect(merged[0]).toMatchObject({ name: "Mục thử", verified: true, sources: ["Sách kiểm thử. NXB Thử, 2020, tr. 5"] });
  });
  it("ghi nguồn có đường dẫn và ngày xem", () => {
    expect(formatSource({ type: "bao-chi", title: "Bài", url: "https://a.vn", accessedAt: "2026-12-23" })).toBe("Bài. https://a.vn (xem ngày 23/12/2026)");
  });
  it("lọc OCOP theo sao, địa phương, ngành hàng, chủ thể", () => {
    const a = { ...product, aliases: [], tags: [] } as unknown as OcopRecord;
    const b: OcopRecord = { ...a, id: "khac", stars: 3, sector: "do-uong", locality: { commune: "Xã Khác" }, producer: { name: "Cơ sở", type: "ho-kinh-doanh" } };
    const ids = (f: Parameters<typeof filterOcop>[1]) => filterOcop([a, b], f).map((p) => p.id);
    expect(ids({})).toHaveLength(2);
    expect(ids({ stars: "3" })).toEqual(["khac"]);
    expect(ids({ commune: "Xã Thử" })).toEqual(["san-pham-thu"]);
    expect(ids({ sector: "do-uong", producerType: "hop-tac-xa" })).toEqual([]);
    expect(ids({ q: "htx thu" })).toEqual(["san-pham-thu"]);
    expect(ocopToKnowledge(a)).toMatchObject({ href: "/ocop/san-pham-thu", verified: true });
  });
});
