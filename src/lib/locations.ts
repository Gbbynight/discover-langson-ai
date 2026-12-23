import data from "@/data/locations.json";
import { CATEGORY_LABEL, PLACES, PUBLISHED_RECORDS } from "./places";

export type PlaceLocation = { placeId: string; lat: number; lng: number; source: string; sourceUrl: string };

const approved: PlaceLocation[] = PUBLISHED_RECORDS.flatMap((r) => (r.location ? [{ placeId: r.id, ...r.location }] : []));

/** Tọa độ trong mục đã duyệt được ưu tiên hơn tọa độ khai báo sẵn. */
export const LOCATIONS: PlaceLocation[] = [...data.locations.filter((l) => !approved.some((a) => a.placeId === l.placeId)), ...approved];

/** Khung bản đồ quanh tỉnh Lạng Sơn: [tây nam, đông bắc]. Chỉ để giới hạn vùng nhìn, không phải địa giới. */
export const MAP_BOUNDS: [[number, number], [number, number]] = [[21.2, 105.9], [22.6, 107.5]];

/** Những loại mục gắn với một địa điểm cụ thể (món ăn, đặc sản thì không). */
const LOCATED = new Set(["danh-thang", "di-tich", "truyen-thuyet", "le-hoi", "van-hoa"]);

export type MapPoint = { id: string; name: string; category: string; categoryLabel: string; lat: number; lng: number };

export function mapPoints(): MapPoint[] {
  return LOCATIONS.flatMap((l) => {
    const p = PLACES.find((x) => x.id === l.placeId);
    return p ? [{ id: p.id, name: p.name, category: p.category, categoryLabel: CATEGORY_LABEL[p.category] ?? p.category, lat: l.lat, lng: l.lng }] : [];
  });
}

export function placesWithoutLocation() {
  return PLACES.filter((p) => LOCATED.has(p.category) && !LOCATIONS.some((l) => l.placeId === p.id));
}

export function getLocation(placeId: string): PlaceLocation | undefined {
  return LOCATIONS.find((l) => l.placeId === placeId);
}
