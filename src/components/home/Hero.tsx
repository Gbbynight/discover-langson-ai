import Link from "next/link";
import { MuseumPhoto, PhotoCredit } from "@/components/shared/MuseumPhoto";
import { HOME } from "@/data/home";
import { getImage } from "@/lib/media";

export function Hero() {
  const image = getImage(HOME.heroImage);
  return (
    <section className="tren-nen-xanh relative flex min-h-[calc(100svh-4.75rem)] items-end overflow-hidden bg-rung-dam text-kem xl:min-h-[calc(100svh-7.75rem)]">
      <MuseumPhoto image={image} sizes="100vw" priority className="hero-anh" />
      <div className="absolute inset-0 bg-linear-to-t from-rung-dam via-rung-dam/65 via-45% to-transparent to-90%" />
      <div className="khung relative pb-8 pt-40 md:pb-12">
        <h1 className="text-[clamp(2.5rem,1.35rem+5.6vw,6.25rem)] font-semibold !leading-[1.08]">Chạm vào <br />vẻ đẹp Xứ Lạng</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">Bảo tàng số mở về văn hóa, lịch sử, thiên nhiên, ẩm thực và di sản tỉnh Lạng Sơn.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/kham-pha" className="nut nut-vang">Khám phá ngay</Link>
          <Link href="/tro-ly" className="nut nut-vien bg-rung-dam/40">Hỏi trợ lý AI</Link>
        </div>
        {image && (
          <div className="mt-10 border-t border-kem/30 pt-3 text-sm">
            <p>{image.alt}</p>
            <PhotoCredit image={image} className="mt-0.5 text-kem/85" />
          </div>
        )}
      </div>
    </section>
  );
}
