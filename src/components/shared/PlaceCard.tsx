import Link from "next/link";
import { CATEGORY_LABEL, type Place } from "@/lib/places";
import { imageOfPlace } from "@/lib/media";
import { MuseumPhoto } from "./MuseumPhoto";

export function VerifyStatus({ verified, className = "" }: { verified: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs ${className}`}>
      <span aria-hidden="true" className={`size-2 rounded-full ${verified ? "bg-rung" : "border border-current"}`} />
      {verified ? "Đã kiểm chứng nguồn" : "Chưa kiểm chứng nguồn"}
    </span>
  );
}

/** Thẻ hiện vật: ảnh phía trên, nhãn trưng bày phía dưới. */
export function PlaceCard({ place, heading: H = "h3" }: { place: Place; heading?: "h2" | "h3" }) {
  return (
    <Link href={`/kham-pha/${place.id}`} className="group flex h-full flex-col bg-white">
      <div className="relative aspect-[4/3] overflow-hidden">
        <MuseumPhoto image={imageOfPlace(place.id)} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 90vw" className="anh-phong" />
      </div>
      <div className="flex flex-1 flex-col gap-2 border-t-2 border-vang p-5">
        <span className="text-sm text-do">{CATEGORY_LABEL[place.category] ?? place.category}</span>
        <H className="text-xl font-semibold text-rung group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{place.name}</H>
        <p className="text-[0.95rem] leading-relaxed">{place.summary}</p>
        <VerifyStatus verified={place.verified} className="mt-auto pt-2 text-muc/75" />
      </div>
    </Link>
  );
}
