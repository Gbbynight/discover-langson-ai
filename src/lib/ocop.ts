import published from "@/data/xuat-ban/ocop.json";
import type { OcopRecord } from "./records";
import { normalize } from "./search";

/** Sáu nhóm sản phẩm theo Quyết định 26/2026/QĐ-TTg. */
export const SECTOR_LABEL: Record<string, string> = {
  "thuc-pham": "Thực phẩm",
  "do-uong": "Đồ uống",
  "duoc-lieu": "Dược liệu và sản phẩm từ dược liệu",
  "thu-cong-my-nghe": "Hàng thủ công mỹ nghệ",
  "sinh-vat-canh": "Sinh vật cảnh",
  "du-lich": "Dịch vụ du lịch cộng đồng, du lịch sinh thái và điểm du lịch",
};

export const PRODUCER_LABEL: Record<string, string> = {
  "hop-tac-xa": "Hợp tác xã",
  "to-hop-tac": "Tổ hợp tác",
  "doanh-nghiep": "Doanh nghiệp",
  "trang-trai": "Trang trại",
  "ho-kinh-doanh": "Hộ sản xuất, hộ gia đình có đăng ký kinh doanh",
  "to-chuc-du-lich": "Hội, hiệp hội, trung tâm điều hành du lịch",
};

export const OCOP_PRODUCTS = published.muc as OcopRecord[];

export type OcopFilter = { q?: string; stars?: string; commune?: string; sector?: string; producerType?: string };

export function filterOcop(items: OcopRecord[], f: OcopFilter): OcopRecord[] {
  const q = normalize(f.q ?? "");
  return items.filter(
    (p) =>
      (!f.stars || String(p.stars) === f.stars) &&
      (!f.commune || p.locality.commune === f.commune) &&
      (!f.sector || p.sector === f.sector) &&
      (!f.producerType || p.producer.type === f.producerType) &&
      (!q || normalize([p.name, ...p.aliases, ...p.tags, p.summary, p.producer.name, p.locality.commune].join(" ")).includes(q)),
  );
}

export function getOcop(id: string): OcopRecord | undefined {
  return OCOP_PRODUCTS.find((p) => p.id === id);
}
