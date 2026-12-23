import data from "@/data/images.json";

export type MuseumImage = {
  id: string;
  /** Tên file trong public/images */
  file: string;
  width: number;
  height: number;
  alt: string;
  /** Mục trong places.json mà ảnh chụp đúng đối tượng */
  placeId?: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  /** Địa chỉ file gốc, thời điểm chụp, ngày tải, phần đã chỉnh sửa và mã SHA-256 để đối chiếu */
  originalUrl: string;
  takenAt: string;
  downloadedAt: string;
  changes: string;
  sha256: string;
  /** Lưu ý cho người xem, ví dụ ảnh minh họa không chụp tại Lạng Sơn */
  note?: string;
};

export const IMAGES: MuseumImage[] = data.images;

export function getImage(id: string | undefined): MuseumImage | undefined {
  return id ? IMAGES.find((i) => i.id === id) : undefined;
}

export function imageOfPlace(placeId: string): MuseumImage | undefined {
  return IMAGES.find((i) => i.placeId === placeId);
}
