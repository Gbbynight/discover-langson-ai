"use client";
import { useSearchParams } from "next/navigation";
import type { MapPoint } from "@/lib/locations";
import { MuseumMap } from "./MuseumMap";

/** Đọc ?diem=... để mở sẵn điểm được chọn từ trang tư liệu. */
export function MapFromUrl({ points }: { points: MapPoint[] }) {
  return <MuseumMap points={points} initialId={useSearchParams().get("diem") ?? undefined} />;
}
