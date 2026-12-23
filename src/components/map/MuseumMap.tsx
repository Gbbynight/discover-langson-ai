"use client";
import type { Map as LeafletMap, Marker } from "leaflet";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MAP_BOUNDS, type MapPoint } from "@/lib/locations";

const PIN = '<svg viewBox="-10 -10 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2Z"/></svg>';

/**
 * Bản đồ tương tác (Leaflet + OpenStreetMap). Thư viện chỉ tải khi bản đồ sắp hiện trên màn hình.
 * Danh sách bên cạnh luôn dùng được, kể cả khi bản đồ không tải được.
 */
export function MuseumMap({ points, initialId }: { points: MapPoint[]; initialId?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const [selected, setSelected] = useState<string | undefined>(initialId);
  const [locked, setLocked] = useState(true);
  const [failed, setFailed] = useState(false);
  const current = points.find((p) => p.id === selected);

  useEffect(() => {
    const el = box.current;
    if (!el || points.length === 0) return;
    let cancelled = false;
    const pins = markers.current;

    const start = async () => {
      try {
        const L = (await import("leaflet")).default;
        if (cancelled || map.current) return;
        const touch = window.matchMedia("(pointer: coarse)").matches;
        if (!touch) setLocked(false);
        const m = L.map(el, { maxBounds: MAP_BOUNDS, maxBoundsViscosity: 1, minZoom: 8, maxZoom: 17, scrollWheelZoom: false, dragging: !touch });
        map.current = m;
        m.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          bounds: MAP_BOUNDS,
          attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
        }).addTo(m);
        for (const p of points) {
          const marker = L.marker([p.lat, p.lng], { title: p.name, alt: p.name, icon: L.divIcon({ className: "ghim", html: PIN, iconSize: [36, 36] }) })
            .addTo(m)
            .on("click", () => setSelected(p.id));
          pins.set(p.id, marker);
        }
        const first = points.find((p) => p.id === initialId);
        if (first) m.setView([first.lat, first.lng], 14);
        else m.fitBounds(points.map((p) => [p.lat, p.lng]), { padding: [48, 48], maxZoom: 14 });
        // Đánh dấu ghim đang chọn sau khi các ghim đã có mặt.
        if (first) pins.get(first.id)?.getElement()?.setAttribute("data-chon", "true");
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); void start(); }
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      map.current?.remove();
      map.current = null;
      pins.clear();
    };
  }, [points, initialId]);

  useEffect(() => {
    for (const [id, marker] of markers.current) marker.getElement()?.setAttribute("data-chon", String(id === selected));
  }, [selected]);

  function choose(p: MapPoint) {
    setSelected(p.id);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.current?.setView([p.lat, p.lng], 14, { animate: !still });
  }

  function unlock() {
    map.current?.dragging.enable();
    setLocked(false);
  }

  return (
    <div className="grid lg:grid-cols-[1fr_22rem]">
      <div className="relative isolate h-[60svh] min-h-80 bg-kem-dam text-muc lg:h-[34rem]">
        <div ref={box} className="absolute inset-0" role="region" aria-label="Bản đồ các điểm trong bảo tàng" />
        {failed && <p className="absolute inset-0 grid place-items-center p-6 text-center">Không tải được bản đồ. Bạn vẫn có thể xem danh sách các điểm.</p>}
        {locked && !failed && (
          <button type="button" onClick={unlock} className="nut nut-do absolute bottom-8 left-1/2 z-[500] -translate-x-1/2 whitespace-nowrap pointer-fine:hidden">Chạm để di chuyển bản đồ</button>
        )}
      </div>
      <div className="flex flex-col bg-white text-muc">
        <ul className="flex-1 overflow-y-auto lg:max-h-[24rem]">
          {points.map((p) => (
            <li key={p.id} className="border-b border-muc/15">
              <button type="button" onClick={() => choose(p)} aria-pressed={p.id === selected} className="flex min-h-14 w-full flex-col justify-center border-l-4 border-transparent px-5 py-2 text-left hover:bg-kem aria-pressed:border-do aria-pressed:bg-kem">
                <span className="font-semibold">{p.name}</span>
                <span className="text-sm">{p.categoryLabel}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t-2 border-vang p-5" aria-live="polite">
          {current ? (
            <>
              <p className="font-serif text-xl font-semibold text-rung">{current.name}</p>
              <Link href={`/kham-pha/${current.id}`} className="lien-ket mt-1 inline-flex min-h-11 items-center">Xem tư liệu về {current.name}</Link>
            </>
          ) : <p>Chọn một điểm trên bản đồ hoặc trong danh sách.</p>}
        </div>
      </div>
    </div>
  );
}
