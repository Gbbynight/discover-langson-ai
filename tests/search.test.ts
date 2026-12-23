import { describe, expect, it } from "vitest";
import { normalize, searchPlaces } from "@/lib/search";
import { PLACES } from "@/lib/places";

describe("normalize", () => {
  it("bỏ dấu và chữ đ", () => {
    expect(normalize("Động Tam Thanh!")).toBe("dong tam thanh");
  });
});

describe("searchPlaces", () => {
  it("tìm đúng địa điểm khi hỏi có dấu hoặc không dấu", () => {
    expect(searchPlaces("Ải Chi Lăng ở đâu?", PLACES)[0]?.place.id).toBe("ai-chi-lang");
    expect(searchPlaces("ai chi lang o dau", PLACES)[0]?.place.id).toBe("ai-chi-lang");
  });
  it("tìm theo bí danh và thẻ", () => {
    expect(searchPlaces("Liễu Thăng bị chém ở đâu", PLACES)[0]?.place.id).toBe("ai-chi-lang");
    expect(searchPlaces("món lá mắc mật", PLACES)[0]?.place.id).toBe("vit-quay-mac-mat");
  });
  it("không trả về gì với câu hỏi không liên quan", () => {
    expect(searchPlaces("thủ đô của Pháp", PLACES)).toEqual([]);
    expect(searchPlaces("   ", PLACES)).toEqual([]);
  });
  it("giới hạn số kết quả", () => {
    expect(searchPlaces("món ăn đặc sản ẩm thực", PLACES, 2).length).toBeLessThanOrEqual(2);
  });
});

describe("dữ liệu", () => {
  it("mã mục không trùng và mục đã kiểm chứng phải có nguồn", () => {
    expect(new Set(PLACES.map((p) => p.id)).size).toBe(PLACES.length);
    for (const p of PLACES) if (p.verified) expect(p.sources.length).toBeGreaterThan(0);
  });
});
