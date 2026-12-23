"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { PlaceCard } from "@/components/shared/PlaceCard";
import { CATEGORY_LABEL, type Place } from "@/lib/places";
import { normalize } from "@/lib/search";

export function PlaceBrowser({ places }: { places: Place[] }) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  // Loại nằm trên địa chỉ trang (?loai=...) để menu con và liên kết chia sẻ mở đúng bộ lọc.
  const param = useSearchParams().get("loai") ?? "";
  const cat = param in CATEGORY_LABEL ? param : "";
  const setCat = (value: string) => router.replace(value ? `${pathname}?loai=${value}` : pathname, { scroll: false });

  const categories = Object.entries(CATEGORY_LABEL).filter(([k]) => k === cat || places.some((p) => p.category === k));

  const shown = useMemo(() => {
    const nq = normalize(q);
    return places.filter(
      (p) => (!cat || p.category === cat) && (!nq || normalize(`${p.name} ${p.aliases.join(" ")} ${p.tags.join(" ")} ${p.summary}`).includes(nq)),
    );
  }, [places, q, cat]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-[1fr_16rem]">
        <div>
          <label className="mb-1 block font-semibold" htmlFor="tim">Tìm kiếm</label>
          <input id="tim" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm: động, lễ hội, món ăn…" className="o-nhap" />
        </div>
        <div>
          <label className="mb-1 block font-semibold" htmlFor="loai">Loại</label>
          <select id="loai" value={cat} onChange={(e) => setCat(e.target.value)} className="o-nhap">
            <option value="">Tất cả</option>
            {categories.map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>
      <p className="my-5" aria-live="polite">{shown.length ? `${shown.length} mục` : "Không có mục phù hợp. Thử từ khóa khác hoặc chọn loại Tất cả."}</p>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <li key={p.id}><PlaceCard place={p} heading="h2" /></li>)}
      </ul>
    </>
  );
}
