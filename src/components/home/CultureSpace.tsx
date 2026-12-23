import Link from "next/link";
import { PlaceCard } from "@/components/shared/PlaceCard";
import { HOME } from "@/data/home";
import { getSection, topicHref } from "@/data/sections";
import { getPlace } from "@/lib/places";

export function CultureSpace() {
  const section = getSection("van-hoa");
  const items = HOME.culture.flatMap((id) => getPlace(id) ?? []);
  return (
    <section className="khung py-16 md:py-24" aria-labelledby="van-hoa-td">
      <h2 id="van-hoa-td" className="tieu-de text-rung">Không gian văn hóa và di sản</h2>
      <p className="mt-3 max-w-2xl text-lg">{section.intro}</p>
      <ul className="mt-5 flex flex-wrap gap-x-6">
        {section.topics.map((t) => <li key={t.id}><Link href={topicHref(section, t)} className="lien-ket inline-flex min-h-11 items-center">{t.label}</Link></li>)}
      </ul>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => <li key={p.id} className="hien-dan"><PlaceCard place={p} /></li>)}
      </ul>
    </section>
  );
}
