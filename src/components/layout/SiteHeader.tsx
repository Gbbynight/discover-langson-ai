"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SECTIONS, topicHref } from "@/data/sections";
import { Brand } from "./Brand";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 12 12" className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m2 4 4 4 4-4" /></svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  // Đóng menu con khi bấm ra ngoài hoặc nhấn Esc.
  useEffect(() => {
    if (!openId) return;
    const onDown = (e: PointerEvent) => { const t = e.target as Node; if (!nav.current?.contains(t) && !dialog.current?.contains(t)) setOpenId(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenId(null); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [openId]);

  // Quay ngang máy hoặc phóng to cửa sổ: đóng menu điện thoại.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 78rem)");
    const close = () => { if (mq.matches) dialog.current?.close(); };
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const closeMobile = () => dialog.current?.close();

  return (
    <header className="tren-nen-xanh sticky top-0 z-50 bg-rung text-kem xl:-top-[4.75rem]">
      <div className="khung flex h-[4.75rem] items-center justify-between gap-4">
        <Brand />
        <p className="hidden font-serif italic text-vang xl:block">Số hóa di sản – Lan tỏa bản sắc – Kết nối tương lai</p>
        <button type="button" onClick={() => { dialog.current?.showModal(); setMenuOpen(true); }} aria-expanded={menuOpen} aria-controls="menu-dien-thoai" className="nut nut-vien !min-h-11 !px-4 xl:hidden">
          <svg viewBox="0 0 18 12" className="h-3 w-[18px]" aria-hidden="true" stroke="currentColor" strokeWidth="1.8"><path d="M0 1h18M0 6h18M0 11h18" /></svg>
          Menu
        </button>
      </div>

      {/* Máy tính */}
      <nav ref={nav} aria-label="Menu chính" className="hidden border-t border-kem/15 xl:block">
        <ul className="khung flex justify-between text-[0.9rem]">
          <li>
            <Link href="/" aria-current={isCurrent("/") ? "page" : undefined} className="flex h-12 items-center border-b-2 border-transparent hover:text-vang aria-[current=page]:border-vang">Trang chủ</Link>
          </li>
          {SECTIONS.map((s, i) => (
            <li key={s.id} className="relative flex items-center" onPointerEnter={(e) => e.pointerType === "mouse" && setOpenId(s.id)} onPointerLeave={(e) => e.pointerType === "mouse" && setOpenId(null)}>
              <Link href={s.href} onClick={() => setOpenId(null)} aria-current={isCurrent(s.href) ? "page" : undefined} className="flex h-12 items-center border-b-2 border-transparent hover:text-vang aria-[current=page]:border-vang">{s.label}</Link>
              <button type="button" aria-expanded={openId === s.id} aria-controls={`menu-${s.id}`} aria-label={`Menu con: ${s.label}`} onClick={(e) => { if (e.detail === 0 || openId !== s.id) setOpenId(openId === s.id ? null : s.id); }} className="grid h-12 w-6 place-items-center">
                <Chevron open={openId === s.id} />
              </button>
              <ul id={`menu-${s.id}`} hidden={openId !== s.id} className={`absolute top-full w-72 border-t-2 border-vang bg-rung-dam py-2 shadow-xl ${i >= SECTIONS.length - 2 ? "right-0" : "left-0"}`}>
                {s.topics.map((t) => (
                  <li key={t.id}>
                    <Link href={topicHref(s, t)} onClick={() => setOpenId(null)} className="block px-5 py-2.5 hover:bg-rung hover:text-vang">{t.label}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      {/* Điện thoại và máy tính bảng */}
      <dialog ref={dialog} id="menu-dien-thoai" aria-label="Menu chính" onClose={() => setMenuOpen(false)} className="tren-nen-xanh m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-rung-dam text-kem">
        <div className="khung flex h-[4.75rem] items-center justify-between gap-4">
          <Brand onClick={closeMobile} />
          <button type="button" onClick={closeMobile} className="nut nut-vien !min-h-11 !px-4">Đóng</button>
        </div>
        <nav aria-label="Menu chính" className="khung pb-10">
          <ul className="border-t border-kem/20">
            <li className="border-b border-kem/20">
              <Link href="/" onClick={closeMobile} className="flex min-h-14 items-center font-serif text-xl">Trang chủ</Link>
            </li>
            {SECTIONS.map((s) => (
              <li key={s.id} className="border-b border-kem/20">
                <div className="flex items-stretch">
                  <Link href={s.href} onClick={closeMobile} aria-current={isCurrent(s.href) ? "page" : undefined} className="flex min-h-14 flex-1 items-center font-serif text-xl aria-[current=page]:text-vang">{s.label}</Link>
                  <button type="button" aria-expanded={openId === s.id} aria-controls={`menu-dt-${s.id}`} aria-label={`Menu con: ${s.label}`} onClick={() => setOpenId(openId === s.id ? null : s.id)} className="grid w-14 place-items-center">
                    <Chevron open={openId === s.id} />
                  </button>
                </div>
                <ul id={`menu-dt-${s.id}`} hidden={openId !== s.id} className="pb-3">
                  {s.topics.map((t) => (
                    <li key={t.id}><Link href={topicHref(s, t)} onClick={closeMobile} className="flex min-h-11 items-center border-l-2 border-vang pl-4">{t.label}</Link></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
