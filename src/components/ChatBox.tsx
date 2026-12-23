"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

type Msg =
  | { role: "user"; text: string }
  | { role: "ai"; text: string; sources: { id: string; name: string; verified: boolean }[] }
  | { role: "error"; text: string };

const SUGGESTIONS = ["Ải Chi Lăng nổi tiếng vì sao?", "Món vịt quay lá mắc mật có gì đặc biệt?", "Lên Mẫu Sơn mùa đông cần chú ý gì?"];
const noop = () => () => {};

export function ChatBox() {
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const initial = useSearchParams().get("q") ?? "";
  const [input, setInput] = useState(initial);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);

  async function ask(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message: question }) });
      const data = await res.json();
      setMsgs((m) => [...m, res.ok ? { role: "ai", text: data.answer, sources: data.sources } : { role: "error", text: data.message ?? "Có lỗi xảy ra." }]);
    } catch {
      setMsgs((m) => [...m, { role: "error", text: "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex min-h-48 flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm" aria-live="polite">
        {msgs.length === 0 && (
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" disabled={!hydrated || busy} onClick={() => ask(s)} className="rounded-full border border-nui px-3 py-1.5 text-sm text-nui">{s}</button>
            ))}
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "self-end rounded-2xl bg-nui px-3 py-2 text-white" : m.role === "error" ? "rounded-2xl bg-red-50 px-3 py-2 text-red-800" : "rounded-2xl bg-nen px-3 py-2"}>
            <p className="whitespace-pre-wrap">{m.text}</p>
            {m.role === "ai" && (
              <p className="mt-2 text-xs text-muc/70">
                Dữ liệu đã dùng:{" "}
                {m.sources.length
                  ? m.sources.map((s, j) => (
                      <span key={s.id}>{j > 0 && ", "}<Link className="underline" href={`/kham-pha/${s.id}`}>{s.name}</Link>{!s.verified && " (chưa kiểm chứng)"}</span>
                    ))
                  : "không có mục phù hợp"}
              </p>
            )}
          </div>
        ))}
        {busy && <p className="text-sm text-muc/60">Trợ lý đang trả lời…</p>}
      </div>
      <form method="post" onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2">
        <label htmlFor="cau-hoi" className="sr-only">Câu hỏi</label>
        <input id="cau-hoi" value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Hỏi về Lạng Sơn…" className="min-h-11 flex-1 rounded-xl border border-black/15 bg-white px-3" />
        <button type="submit" disabled={!hydrated || busy || !input.trim()} className="rounded-xl bg-hoi px-4 font-semibold text-white disabled:opacity-50">Gửi</button>
      </form>
    </div>
  );
}
