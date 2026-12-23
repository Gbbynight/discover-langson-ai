import Link from "next/link";
import { PLACES } from "@/lib/places";

export default function Home() {
  const verified = PLACES.filter((p) => p.verified).length;
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-nui-dam sm:text-3xl">Khám phá Xứ Lạng cùng trợ lý AI</h1>
        <p className="mt-2 max-w-2xl">
          Hỏi về danh thắng, di tích, lễ hội và món ăn của Lạng Sơn. Trợ lý chỉ trả lời dựa trên dữ liệu nhóm đã biên soạn và luôn ghi rõ nguồn mục dữ liệu đã dùng.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/tro-ly" className="rounded-xl bg-hoi px-4 py-2.5 font-semibold text-white">Hỏi trợ lý AI</Link>
          <Link href="/kham-pha" className="rounded-xl border border-nui px-4 py-2.5 font-semibold text-nui">Xem {PLACES.length} mục dữ liệu</Link>
        </div>
      </section>
      <p className="text-sm text-muc/70">
        Đã kiểm chứng nguồn: {verified}/{PLACES.length} mục.
      </p>
    </div>
  );
}
