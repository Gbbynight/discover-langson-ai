import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discover Lang Son AI – Khám phá Xứ Lạng",
  description: "Trợ lý AI giới thiệu danh thắng, lịch sử, lễ hội và ẩm thực Lạng Sơn.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const NAV = [
  { href: "/", label: "Trang chủ" },
  { href: "/kham-pha", label: "Khám phá" },
  { href: "/tro-ly", label: "Hỏi trợ lý AI" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-dvh font-sans">
        <header className="bg-nui text-white">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
            <Link href="/" className="mr-auto text-lg font-bold">Khám phá Xứ Lạng</Link>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-lg px-2 py-1 hover:bg-nui-dam">{n.label}</Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-8 text-sm text-muc/70">
          Sản phẩm dự thi Zenius National Championship 2026–2027 – Bảng A. Nội dung do nhóm học sinh biên soạn và kiểm chứng; câu trả lời của AI có thể sai, hãy đối chiếu nguồn.
        </footer>
      </body>
    </html>
  );
}
