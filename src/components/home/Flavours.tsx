import Link from "next/link";
import { MuseumPhoto, PhotoCredit } from "@/components/shared/MuseumPhoto";
import { StarAnise } from "@/components/shared/StarAnise";
import { HOME } from "@/data/home";
import { imageOfPlace } from "@/lib/media";
import { getPlace } from "@/lib/places";

export function Flavours() {
  const items = HOME.flavours.flatMap((id) => getPlace(id) ?? []);
  const lead = items.map((p) => imageOfPlace(p.id)).find(Boolean);
  return (
    <section className="tren-nen-xanh relative overflow-hidden bg-rung text-kem" aria-labelledby="huong-vi-td">
      <StarAnise className="absolute -right-24 -top-24 w-[26rem] text-vang opacity-15" />
      <div className="khung relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <h2 id="huong-vi-td" className="tieu-de">Hương vị Xứ Lạng</h2>
          <p className="mt-3 text-lg">Món ăn, gia vị và nông sản có trong bảo tàng.</p>
          {lead && (
            <figure className="mt-8">
              <div className="relative aspect-[4/3] overflow-hidden"><MuseumPhoto image={lead} sizes="(min-width: 1024px) 40vw, 100vw" /></div>
              <figcaption className="mt-2 text-sm">{lead.alt}<PhotoCredit image={lead} className="mt-0.5 text-kem/80" /></figcaption>
            </figure>
          )}
          <Link href="/am-thuc" className="nut nut-vang mt-8">Vào khu ẩm thực và sản vật</Link>
        </div>
        <ul className="border-t border-vang/50">
          {items.map((p) => (
            <li key={p.id} className="border-b border-vang/50">
              <Link href={`/kham-pha/${p.id}`} className="group block py-6">
                <span className="font-serif text-2xl font-semibold text-vang group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 md:text-3xl">{p.name}</span>
                <span className="mt-2 block leading-relaxed">{p.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
