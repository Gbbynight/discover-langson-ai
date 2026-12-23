import data from "@/data/places.json";
import published from "@/data/xuat-ban/di-san.json";
import { formatSource, type HeritageRecord } from "./records";

export type Place = {
  id: string;
  name: string;
  category: string;
  aliases: string[];
  tags: string[];
  summary: string;
  details: string;
  sources: string[];
  verified: boolean;
};

export const CATEGORY_LABEL: Record<string, string> = {
  "danh-thang": "Danh thắng",
  "di-tich": "Di tích",
  "truyen-thuyet": "Truyền thuyết",
  "le-hoi": "Lễ hội",
  "van-hoa": "Văn hóa",
  "am-thuc": "Ẩm thực",
  "dac-san": "Đặc sản",
  "cach-lam": "Cách làm món ăn",
  "dan-ca": "Dân ca, dân vũ",
  "nghe-truyen-thong": "Trang phục và nghề truyền thống",
  "nhan-vat": "Nhân vật",
};

export const PUBLISHED_RECORDS = published.muc as HeritageRecord[];

/** Mục đã duyệt trong kho tri thức thay cho mục mẫu cùng mã; mục mẫu còn lại vẫn hiện kèm nhãn chưa kiểm chứng. */
export function mergePlaces(samples: Place[], records: HeritageRecord[]): Place[] {
  const approved: Place[] = records.map(({ id, name, category, aliases, tags, summary, details, sources }) => ({
    id, name, category, aliases, tags, summary, details, sources: sources.map(formatSource), verified: true,
  }));
  return [...samples.map((s) => approved.find((a) => a.id === s.id) ?? s), ...approved.filter((a) => !samples.some((s) => s.id === a.id))];
}

export const PLACES: Place[] = mergePlaces(data.places, PUBLISHED_RECORDS);

export function getPlace(id: string): Place | undefined {
  return PLACES.find((p) => p.id === id);
}
