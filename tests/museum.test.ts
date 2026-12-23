import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { HOME } from "@/data/home";
import { SECTIONS, topicHref } from "@/data/sections";
import { formatContribution, mailtoLink } from "@/lib/contribution";
import { LOCATIONS, MAP_BOUNDS, mapPoints } from "@/lib/locations";
import { IMAGES, getImage } from "@/lib/media";
import { CATEGORY_LABEL, PLACES, getPlace } from "@/lib/places";
import { makeQuiz, maskName } from "@/lib/quiz";
import { normalize } from "@/lib/search";

describe("menu và chủ đề", () => {
  it("mỗi liên kết trong menu trỏ tới một trang có thật", () => {
    for (const s of SECTIONS)
      for (const href of [s.href, ...s.topics.map((t) => topicHref(s, t))])
        expect(existsSync(`src/app${href.split(/[?#]/)[0]}/page.tsx`), href).toBe(true);
  });
  it("loại dữ liệu trong chủ đề hợp lệ và mọi loại đều có chỗ hiển thị", () => {
    const used = new Set(SECTIONS.flatMap((s) => s.topics.flatMap((t) => t.categories ?? [])));
    for (const c of used) expect(CATEGORY_LABEL[c], c).toBeDefined();
    for (const p of PLACES) expect(used.has(p.category), p.id).toBe(true);
  });
  it("mục nổi bật trên trang chủ đều tồn tại", () => {
    for (const id of [...HOME.destinations, ...HOME.flavours, ...HOME.culture]) expect(getPlace(id), id).toBeDefined();
  });
});

describe("hình ảnh", () => {
  it("ảnh nào cũng có file, tác giả, giấy phép và trang nguồn", () => {
    for (const i of IMAGES) {
      expect(existsSync(`public/images/${i.file}`), i.file).toBe(true);
      expect(i.alt && i.author && i.license, i.id).toBeTruthy();
      expect(i.licenseUrl, i.id).toMatch(/^https:\/\//);
      expect(i.sourceUrl, i.id).toMatch(/^https:\/\//);
      expect(i.downloadedAt, i.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(i.license, i.id).toMatch(/^(CC BY(-SA)? \d\.\d|CC0|Phạm vi công cộng|Nhóm tự chụp)$/);
      expect(createHash("sha256").update(readFileSync(`public/images/${i.file}`)).digest("hex"), i.file).toBe(i.sha256);
      if (i.placeId) expect(getPlace(i.placeId), i.id).toBeDefined();
    }
  });
  it("không có file ảnh nào thiếu thông tin nguồn", () => {
    const files = readdirSync("public/images").filter((f) => !f.startsWith("."));
    expect(files.sort()).toEqual(IMAGES.map((i) => i.file).sort());
  });
  it("mã ảnh dùng trong các khu và trang chủ đều tồn tại", () => {
    for (const id of [HOME.heroImage, ...SECTIONS.map((s) => s.image)]) if (id) expect(getImage(id), id).toBeDefined();
  });
});

describe("bản đồ", () => {
  it("tọa độ có nguồn, đúng mục và nằm trong khung bản đồ", () => {
    const [[s, w], [n, e]] = MAP_BOUNDS;
    expect(mapPoints()).toHaveLength(LOCATIONS.length);
    for (const l of LOCATIONS) {
      expect(l.sourceUrl).toMatch(/^https:\/\//);
      expect(l.lat > s && l.lat < n && l.lng > w && l.lng < e, l.placeId).toBe(true);
    }
  });
});

describe("đoán tên", () => {
  it("mô tả đã che tên và bí danh", () => {
    for (const p of PLACES) {
      const clue = normalize(maskName(p));
      for (const n of [p.name, ...p.aliases]) expect(` ${clue} `.includes(` ${normalize(n)} `), `${p.id}: ${n}`).toBe(false);
    }
  });
  it("mỗi câu có 4 lựa chọn khác nhau, gồm đáp án", () => {
    const quiz = makeQuiz(PLACES);
    expect(quiz).toHaveLength(5);
    for (const q of quiz) {
      expect(new Set(q.options.map((o) => o.id)).size).toBe(4);
      expect(q.options.some((o) => o.id === q.placeId)).toBe(true);
    }
  });
});

describe("đóng góp", () => {
  it("soạn đủ nội dung và mã hóa đúng cho thư", () => {
    const c = { kind: "Bổ sung nguồn", subject: "Phở chua", content: " A & B ", source: "Sách X" };
    expect(formatContribution(c)).toContain("Nội dung:\nA & B\n");
    expect(mailtoLink("nhom@example.org", c)).toContain("A%20%26%20B");
  });
});
