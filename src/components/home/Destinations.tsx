import Link from "next/link";
import { PlaceCard } from "@/components/shared/PlaceCard";
import { HOME } from "@/data/home";
import { getPlace } from "@/lib/places";

export function Destinations() {
  const places = HOME.destinations.flatMap((id) => getPlace(id) ?? []);
  return (
    <section className="bg-kem-dam/60 py-16 md:py-24" aria-labelledby="diem-den-td">
      <div className="khung flex flex-wrap items-end justify-between gap-4">
        <h2 id="diem-den-td" className="tieu-de text-rung">Điểm đến nổi bật</h2>
        <Link href="/kham-pha" className="lien-ket inline-flex min-h-11 items-center">Xem toàn bộ tư liệu</Link>
      </div>
      {/* Vuốt ngang trên mọi cỡ màn hình, thẻ bắt vào mép trái */}
      <ul tabIndex={0} aria-label="Điểm đến nổi bật, cuộn ngang để xem thêm" className="mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 md:scroll-px-10 md:px-10 min-[80rem]:scroll-px-[calc((100vw-80rem)/2+2.5rem)] min-[80rem]:px-[calc((100vw-80rem)/2+2.5rem)]">
        {places.map((p) => <li key={p.id} className="w-[82vw] max-w-[24rem] shrink-0 snap-start"><PlaceCard place={p} /></li>)}
      </ul>
    </section>
  );
}
