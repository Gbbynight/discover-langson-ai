import Link from "next/link";
import { SECTIONS } from "@/data/sections";
import { PLACES } from "@/lib/places";
import { Brand } from "./Brand";

export function SiteFooter() {
  const verified = PLACES.filter((p) => p.verified).length;
  return (
    <footer className="tren-nen-xanh bg-rung-dam text-kem">
      <div className="khung grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <Brand />
          <p className="font-serif italic text-vang">Số hóa di sản – Lan tỏa bản sắc – Kết nối tương lai</p>
          <p className="text-sm leading-relaxed">Bảo tàng số mở về văn hóa, lịch sử, thiên nhiên, ẩm thực và di sản Lạng Sơn. Sản phẩm dự thi Zenius National Championship 2026–2027, Bảng A.</p>
        </div>
        <nav aria-label="Các khu của bảo tàng">
          <h2 className="mb-3 text-lg text-vang">Tham quan</h2>
          <ul className="text-sm">
            {SECTIONS.map((s) => <li key={s.id}><Link href={s.href} className="inline-flex min-h-9 items-center hover:text-vang hover:underline">{s.label}</Link></li>)}
          </ul>
        </nav>
        <div className="text-sm leading-relaxed">
          <h2 className="mb-3 text-lg text-vang">Nguồn tư liệu</h2>
          <p>Đã kiểm chứng nguồn {verified}/{PLACES.length} mục. Mục chưa kiểm chứng luôn có nhãn riêng.</p>
          <p className="mt-2">Câu trả lời của AI có thể sai, hãy đối chiếu với nguồn chính thức.</p>
          <Link href="/nguon-tu-lieu" className="mt-3 inline-flex min-h-9 items-center underline underline-offset-4 hover:text-vang">Xem nguồn tư liệu và hình ảnh</Link>
        </div>
        <div className="text-sm leading-relaxed">
          <h2 className="mb-3 text-lg text-vang">Đóng góp cộng đồng</h2>
          <p>Bạn có ảnh tự chụp, tư liệu gia đình hoặc thấy chỗ cần sửa?</p>
          <Link href="/dong-gop" className="nut nut-vang mt-4">Đóng góp tư liệu</Link>
        </div>
      </div>
      <div className="khung">
        <p className="border-t border-kem/15 py-5 text-sm text-kem/80">Trang không có tài khoản, không lưu câu hỏi và không thu thập thông tin cá nhân.</p>
      </div>
    </footer>
  );
}
