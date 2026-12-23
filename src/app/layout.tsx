import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin", "vietnamese"], variable: "--font-playfair", display: "swap" });
const beVietnam = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "600"], variable: "--font-be-vietnam", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Discover Lạng Sơn AI – Bảo tàng số mở về Xứ Lạng", template: "%s – Discover Lạng Sơn AI" },
  description: "Bảo tàng số mở về văn hóa, lịch sử, thiên nhiên, ẩm thực và di sản Lạng Sơn, có trợ lý AI trả lời kèm tư liệu đã dùng.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#173C35" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${playfair.variable} ${beVietnam.variable}`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#noi-dung" className="sr-only z-[60] bg-vang px-4 py-3 text-rung-dam focus:not-sr-only focus:fixed focus:left-2 focus:top-2">Đến nội dung chính</a>
        <SiteHeader />
        <main id="noi-dung" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
