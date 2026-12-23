import Link from "next/link";
import { MuseumPhoto } from "@/components/shared/MuseumPhoto";
import { SECTIONS } from "@/data/sections";
import { getImage } from "@/lib/media";

const SHOWN = ["kham-pha", "van-hoa", "am-thuc", "ban-do"];
// Lưới so le trên máy tính: hai thẻ rộng, hai thẻ hẹp.
const SPAN = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export function Themes() {
  return (
    <section className="khung py-16 md:py-24" aria-labelledby="chu-de-td">
      <h2 id="chu-de-td" className="tieu-de max-w-2xl text-rung">Chọn một lối vào bảo tàng</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-12 md:gap-6">
        {SECTIONS.filter((s) => SHOWN.includes(s.id)).sort((a, b) => SHOWN.indexOf(a.id) - SHOWN.indexOf(b.id)).map((s, i) => (
          <li key={s.id} className={`hien-dan ${SPAN[i]}`}>
            <Link href={s.href} className="tren-nen-xanh group relative flex h-80 items-end overflow-hidden bg-rung text-kem md:h-[26rem]">
              <MuseumPhoto image={getImage(s.image)} sizes="(min-width: 768px) 60vw, 100vw" className="anh-phong" />
              <span className="absolute inset-0 bg-linear-to-t from-rung-dam/95 via-rung-dam/35 to-transparent" />
              <span className="relative block p-6 md:p-8">
                <span className="block font-serif text-2xl font-semibold md:text-3xl">{s.label}</span>
                <span className="mt-2 block max-w-md">{s.intro}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
