import data from "@/data/places.json";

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
};

export const PLACES: Place[] = data.places;

export function getPlace(id: string): Place | undefined {
  return PLACES.find((p) => p.id === id);
}
