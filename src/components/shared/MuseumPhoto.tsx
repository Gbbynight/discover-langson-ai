import Image from "next/image";
import type { MuseumImage } from "@/lib/media";
import { StarAnise } from "./StarAnise";

/** Ảnh phủ kín khung cha (khung cha cần position: relative). Chưa có ảnh hợp lệ thì hiện họa tiết và nói rõ. */
export function MuseumPhoto({ image, sizes, priority = false, className = "" }: { image?: MuseumImage; sizes: string; priority?: boolean; className?: string }) {
  if (!image) {
    return (
      <div className="absolute inset-0 grid place-items-center overflow-hidden bg-rung text-vang">
        <StarAnise className="absolute -right-[18%] -top-[22%] w-4/5 opacity-25" />
        <span className="absolute left-4 top-4 text-xs text-kem/80">Đang chờ ảnh</span>
      </div>
    );
  }
  return <Image src={`/images/${image.file}`} alt={image.alt} fill sizes={sizes} preload={priority} className={`object-cover ${className}`} />;
}

export function PhotoCredit({ image, className = "" }: { image?: MuseumImage; className?: string }) {
  if (!image) return null;
  return (
    <p className={`text-xs ${className}`}>
      {image.note && <>{image.note} </>}
      Ảnh: <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{image.author}</a>,{" "}
      <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{image.license}</a>
    </p>
  );
}
