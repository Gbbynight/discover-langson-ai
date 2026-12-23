/** Kiểu dữ liệu của kho tri thức, khớp với data/schema/*.schema.json. */
export type SourceRef = {
  type: string;
  title: string;
  author?: string;
  publisher?: string;
  year?: number;
  page?: string;
  url?: string;
  accessedAt?: string;
};

export type HeritageRecord = {
  id: string;
  name: string;
  category: string;
  aliases: string[];
  tags: string[];
  summary: string;
  details: string;
  sources: SourceRef[];
  location?: { lat: number; lng: number; source: string; sourceUrl: string };
};

export type OcopRecord = {
  id: string;
  name: string;
  stars: 3 | 4 | 5;
  sector: string;
  locality: { commune: string; formerDistrict?: string };
  producer: { name: string; type: string; website?: string };
  certificate: { decision: string; issuedBy: string; issuedAt: string; expiresAt: string };
  aliases: string[];
  tags: string[];
  summary: string;
  details: string;
  sources: SourceRef[];
};

/** "Tác giả. Tên tài liệu. Nơi xuất bản, năm, tr. 12. Địa chỉ (xem ngày…)" */
export function formatSource(s: SourceRef): string {
  const place = [s.publisher, s.year, s.page && `tr. ${s.page}`].filter(Boolean).join(", ");
  const link = s.url && `${s.url}${s.accessedAt ? ` (xem ngày ${s.accessedAt.split("-").reverse().join("/")})` : ""}`;
  return [s.author, s.title, place, link].filter(Boolean).join(". ");
}
