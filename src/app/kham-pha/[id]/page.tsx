import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MuseumPhoto, PhotoCredit } from "@/components/shared/MuseumPhoto";
import { PlaceCard, VerifyStatus } from "@/components/shared/PlaceCard";
import { getLocation } from "@/lib/locations";
import { imageOfPlace } from "@/lib/media";
import { CATEGORY_LABEL, PLACES, getPlace } from "@/lib/places";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PLACES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const place = getPlace((await params).id);
  return place ? { title: place.name, description: place.summary } : {};
}

export default async function PlacePage({ params }: Props) {
  const place = getPlace((await params).id);
  if (!place) notFound();
  const image = imageOfPlace(place.id);
  const location = getLocation(place.id);
  const related = PLACES.filter((p) => p.id !== place.id && p.category === place.category).slice(0, 3);

  return (
    <>
      <article className="khung py-8 md:py-12">
        <Link href="/kham-pha" className="lien-ket inline-flex min-h-11 items-center">Quay lại danh sách</Link>
        <div className="mt-3 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden bg-kem-dam">
              <MuseumPhoto image={image} sizes="(min-width: 1024px) 700px, 100vw" priority />
            </div>
            {image && (
              <figcaption className="mt-2 text-sm">
                {image.alt}
                <PhotoCredit image={image} className="mt-1" />
              </figcaption>
            )}
          </figure>
          <div className="flex flex-col gap-5">
            <div>
              <Link href={`/kham-pha?loai=${place.category}`} className="text-do underline-offset-4 hover:underline">{CATEGORY_LABEL[place.category] ?? place.category}</Link>
              <h1 className="mt-1 text-4xl font-semibold text-rung md:text-5xl">{place.name}</h1>
            </div>
            <p className="text-lg font-semibold leading-relaxed">{place.summary}</p>
            <p className="leading-relaxed">{place.details}</p>
            <section className="border-l-2 border-vang bg-white/70 px-5 py-4">
              <h2 className="text-xl font-semibold text-rung">Nguồn</h2>
              <VerifyStatus verified={place.verified} className="my-1" />
              {place.sources.length ? (
                <ul className="list-disc pl-5">{place.sources.map((s) => <li key={s}>{s}</li>)}</ul>
              ) : (
                <p>Chưa ghi nguồn. Nội dung cần được nhóm kiểm chứng.</p>
              )}
              <Link href={`/dong-gop?muc=${place.id}`} className="lien-ket mt-2 inline-block">Đính chính hoặc bổ sung nguồn</Link>
            </section>
            <div className="flex flex-wrap gap-3">
              <Link href={`/tro-ly?q=${encodeURIComponent(`Kể cho mình về ${place.name}`)}`} className="nut nut-do">Hỏi trợ lý AI về mục này</Link>
              {location && <Link href={`/ban-do?diem=${place.id}`} className="nut nut-vien text-rung">Xem trên bản đồ</Link>}
            </div>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="khung pb-16" aria-labelledby="lien-quan">
          <h2 id="lien-quan" className="mb-5 text-2xl font-semibold text-rung">Cùng loại {(CATEGORY_LABEL[place.category] ?? place.category).toLowerCase()}</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <li key={p.id}><PlaceCard place={p} /></li>)}
          </ul>
        </section>
      )}
    </>
  );
}
