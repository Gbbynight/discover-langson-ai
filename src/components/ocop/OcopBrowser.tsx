"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { filterOcop, PRODUCER_LABEL, SECTOR_LABEL, type OcopFilter } from "@/lib/ocop";
import type { OcopRecord } from "@/lib/records";

const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, "vi"));

export function OcopBrowser({ items }: { items: OcopRecord[] }) {
  const [f, setF] = useState<OcopFilter>({});
  const shown = useMemo(() => filterOcop(items, f), [items, f]);
  // Chỉ đưa vào bộ lọc những giá trị đang có trong dữ liệu.
  const selects: { key: keyof OcopFilter; label: string; options: [string, string][] }[] = [
    { key: "stars", label: "Số sao", options: unique(items.map((p) => String(p.stars))).reverse().map((v) => [v, `${v} sao`]) },
    { key: "commune", label: "Địa phương", options: unique(items.map((p) => p.locality.commune)).map((v) => [v, v]) },
    { key: "sector", label: "Ngành hàng", options: unique(items.map((p) => p.sector)).map((v) => [v, SECTOR_LABEL[v] ?? v]) },
    { key: "producerType", label: "Chủ thể", options: unique(items.map((p) => p.producer.type)).map((v) => [v, PRODUCER_LABEL[v] ?? v]) },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="ocop-tim" className="mb-1 block font-semibold">Tìm kiếm</label>
          <input id="ocop-tim" type="search" value={f.q ?? ""} onChange={(e) => setF({ ...f, q: e.target.value })} className="o-nhap" />
        </div>
        {selects.map((s) => (
          <div key={s.key}>
            <label htmlFor={`ocop-${s.key}`} className="mb-1 block font-semibold">{s.label}</label>
            <select id={`ocop-${s.key}`} value={f[s.key] ?? ""} onChange={(e) => setF({ ...f, [s.key]: e.target.value })} className="o-nhap">
              <option value="">Tất cả</option>
              {s.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
        ))}
      </div>
      <p className="my-5" aria-live="polite">{shown.length ? `${shown.length} sản phẩm` : "Không có sản phẩm phù hợp với bộ lọc."}</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id}>
            <Link href={`/ocop/${p.id}`} className="group flex h-full flex-col gap-2 border-t-2 border-vang bg-white p-5">
              <span className="text-sm text-do">{p.stars} sao, {SECTOR_LABEL[p.sector] ?? p.sector}</span>
              <h3 className="text-xl font-semibold text-rung group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{p.name}</h3>
              <p className="leading-relaxed">{p.summary}</p>
              <p className="mt-auto pt-2 text-sm">{p.producer.name}, {p.locality.commune}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
