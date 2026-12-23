import { OCOP_PRODUCTS, PRODUCER_LABEL, SECTOR_LABEL } from "./ocop";
import { PLACES, type Place } from "./places";
import { formatSource, type OcopRecord } from "./records";

export type KnowledgeItem = Place & { href: string };

export function ocopToKnowledge(p: OcopRecord): KnowledgeItem {
  return {
    id: p.id,
    name: p.name,
    category: "ocop",
    aliases: p.aliases,
    tags: ["OCOP", `${p.stars} sao`, SECTOR_LABEL[p.sector] ?? p.sector, p.locality.commune, ...p.tags],
    summary: p.summary,
    details: `${p.details} Hạng OCOP: ${p.stars} sao, theo ${p.certificate.decision}, giấy chứng nhận đến ${p.certificate.expiresAt}. Địa phương: ${p.locality.commune}. Chủ thể: ${p.producer.name} (${PRODUCER_LABEL[p.producer.type] ?? p.producer.type}).`,
    sources: p.sources.map(formatSource),
    verified: true,
    href: `/ocop/${p.id}`,
  };
}

/** Toàn bộ tư liệu mà trợ lý AI được dùng: đúng những gì đang hiện trên trang, không gồm bản nháp. */
export const KNOWLEDGE: KnowledgeItem[] = [...PLACES.map((p) => ({ ...p, href: `/kham-pha/${p.id}` })), ...OCOP_PRODUCTS.map(ocopToKnowledge)];
