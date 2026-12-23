import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOcop, OCOP_PRODUCTS, PRODUCER_LABEL, SECTOR_LABEL } from "@/lib/ocop";
import { formatSource } from "@/lib/records";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return OCOP_PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getOcop((await params).id);
  return p ? { title: p.name, description: p.summary } : {};
}

const date = (iso: string) => iso.split("-").reverse().join("/");

export default async function OcopDetailPage({ params }: Props) {
  const p = getOcop((await params).id);
  if (!p) notFound();
  const rows: [string, string][] = [
    ["Hạng", `${p.stars} sao`],
    ["Ngành hàng", SECTOR_LABEL[p.sector] ?? p.sector],
    ["Địa phương", p.locality.formerDistrict ? `${p.locality.commune} (trước đây thuộc ${p.locality.formerDistrict})` : p.locality.commune],
    ["Chủ thể", `${p.producer.name}, ${PRODUCER_LABEL[p.producer.type] ?? p.producer.type}`],
    ["Quyết định công nhận", `${p.certificate.decision}, ${p.certificate.issuedBy}, ngày ${date(p.certificate.issuedAt)}`],
    ["Giấy chứng nhận đến", date(p.certificate.expiresAt)],
  ];
  return (
    <article className="khung max-w-4xl py-8 md:py-12">
      <Link href="/ocop" className="lien-ket inline-flex min-h-11 items-center">Quay lại danh mục OCOP</Link>
      <h1 className="mt-3 text-4xl font-semibold text-rung md:text-5xl">{p.name}</h1>
      <p className="mt-5 text-lg font-semibold leading-relaxed">{p.summary}</p>
      <p className="mt-4 leading-relaxed">{p.details}</p>
      <dl className="mt-8 border-t border-muc/25">
        {rows.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-muc/25 py-3 sm:grid-cols-[14rem_1fr]"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <h2 className="mt-8 text-2xl font-semibold text-rung">Nguồn</h2>
      <ul className="mt-2 list-disc break-words pl-5">{p.sources.map((s) => <li key={s.title}>{formatSource(s)}</li>)}</ul>
      <Link href={`/tro-ly?q=${encodeURIComponent(`Kể cho mình về ${p.name}`)}`} className="nut nut-do mt-8">Hỏi trợ lý AI về sản phẩm này</Link>
    </article>
  );
}
