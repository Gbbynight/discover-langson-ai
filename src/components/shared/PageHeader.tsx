import type { Section } from "@/data/sections";
import { topicHref } from "@/data/sections";
import { getImage } from "@/lib/media";
import Link from "next/link";
import { MuseumPhoto, PhotoCredit } from "./MuseumPhoto";
import { StarAnise } from "./StarAnise";

/** Phần mở đầu của mỗi trang, dùng chung để các khu thống nhất. */
export function PageHeader({ title, intro, section }: { title: string; intro?: string; section?: Section }) {
  const image = getImage(section?.image);
  return (
    <header className="tren-nen-xanh relative overflow-hidden bg-rung text-kem">
      {image ? (
        <>
          <MuseumPhoto image={image} sizes="100vw" priority />
          <div className="absolute inset-0 bg-linear-to-r from-rung-dam/95 via-rung-dam/75 to-rung-dam/25" />
        </>
      ) : (
        <StarAnise className="absolute -right-16 -top-20 w-80 text-vang opacity-25 md:w-[28rem]" />
      )}
      <div className="khung relative flex flex-col gap-4 py-12 md:py-20">
        <h1 className="max-w-3xl text-4xl font-semibold md:text-5xl">{title}</h1>
        {intro && <p className="max-w-2xl text-lg leading-relaxed">{intro}</p>}
        {section && (
          <nav aria-label={`Chủ đề trong ${section.label}`} className="mt-2">
            <ul className="flex flex-wrap gap-2">
              {section.topics.map((t) => (
                <li key={t.id}>
                  <Link href={topicHref(section, t)} className="inline-flex min-h-11 items-center rounded-[3px] border border-kem/50 bg-rung-dam/40 px-4 py-2 text-sm hover:border-vang hover:text-vang">{t.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {image && <div className="mt-2 text-xs">{image.alt}<PhotoCredit image={image} className="text-kem/85" /></div>}
      </div>
    </header>
  );
}
