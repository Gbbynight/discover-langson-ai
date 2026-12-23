"use client";
import { useState } from "react";
import { CATEGORY_LABEL, PLACES } from "@/lib/places";

export function FlashCards() {
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const flip = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {PLACES.map((p) => {
        const shown = open.has(p.id);
        return (
          <li key={p.id}>
            <button type="button" onClick={() => flip(p.id)} aria-expanded={shown} className={`flex min-h-52 w-full flex-col justify-between gap-3 rounded-[3px] p-5 text-left ${shown ? "bg-white" : "bg-rung text-kem hover:bg-rung-dam"}`}>
              <span className={`text-sm ${shown ? "text-do" : "text-vang"}`}>{CATEGORY_LABEL[p.category] ?? p.category}</span>
              {shown ? <span className="text-[0.95rem] leading-relaxed">{p.summary}</span> : <span className="font-serif text-2xl">{p.name}</span>}
              <span className="text-sm underline underline-offset-4">{shown ? "Úp thẻ" : "Lật thẻ"}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
