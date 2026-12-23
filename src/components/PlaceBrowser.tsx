"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORY_LABEL, type Place } from "@/lib/places";
import { normalize } from "@/lib/search";

export function PlaceBrowser({ places }: { places: Place[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const shown = useMemo(() => {
    const nq = normalize(q);
    return places.filter(
      (p) => (!cat || p.category === cat) && (!nq || normalize(`${p.name} ${p.aliases.join(" ")} ${p.tags.join(" ")} ${p.summary}`).includes(nq)),
    );
  }, [places, q, cat]);

  return (
    <>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="tim">Tìm kiếm</label>
        <input id="tim" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm: động, lễ hội, món ăn…" className="min-h-11 flex-1 rounded-xl border border-black/15 bg-white px-3" />
        <label className="sr-only" htmlFor="loai">Loại</label>
        <select id="loai" value={cat} onChange={(e) => setCat(e.target.value)} className="min-h-11 rounded-xl border border-black/15 bg-white px-3">
          <option value="">Tất cả</option>
          {Object.entries(CATEGORY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <p className="text-sm text-muc/70" aria-live="polite">{shown.length} mục</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <li key={p.id}>
            <Link href={`/kham-pha/${p.id}`} className="block h-full rounded-2xl bg-white p-4 shadow-sm hover:ring-2 hover:ring-nui">
              <span className="text-xs font-semibold uppercase text-hoi">{CATEGORY_LABEL[p.category] ?? p.category}</span>
              <h2 className="mt-1 font-bold">{p.name}</h2>
              <p className="mt-1 text-sm">{p.summary}</p>
              {!p.verified && <p className="mt-2 text-xs text-muc/60">Chưa kiểm chứng nguồn</p>}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
