"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

type Source = { id: string; name: string; verified: boolean; href: string };
type Msg =
  | { role: "user"; text: string }
  | { role: "ai"; text: string; sources: Source[]; related: Source[]; unsupportedNumbers: string[]; model: string | null }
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
      setMsgs((m) => [...m, res.ok ? { role: "ai", text: data.answer, sources: data.sources, related: data.related, unsupportedNumbers: data.unsupportedNumbers, model: data.model } : { role: "error", text: data.message ?? "Có lỗi xảy ra." }]);
    } catch {
      setMsgs((m) => [...m, { role: "error", text: "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex min-h-64 flex-col gap-3 border-t-2 border-vang bg-white p-4 sm:p-6" aria-live="polite">
        {msgs.length === 0 && (
          <div className="flex flex-wrap gap-2">
            <p className="w-full font-semibold">Gợi ý để bắt đầu</p>
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" disabled={!hydrated || busy} onClick={() => ask(s)} className="min-h-11 rounded-[3px] border border-rung px-4 py-2 text-left text-rung hover:bg-kem">{s}</button>
            ))}
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "user" ? "max-w-[85%] self-end rounded-md rounded-br-none bg-rung px-4 py-3 text-white" : m.role === "error" ? "border-l-2 border-do bg-kem px-4 py-3" : "max-w-[92%] rounded-md rounded-tl-none bg-kem px-4 py-3"}>
            <p className="whitespace-pre-wrap">{m.text}</p>
            {m.role === "ai" && <AnswerSources {...m} />}
          </div>
        ))}
        {busy && <p className="text-muc/80">Trợ lý đang trả lời…</p>}
      </div>
      <form method="post" onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex gap-2">
        <label htmlFor="cau-hoi" className="sr-only">Câu hỏi</label>
        <input id="cau-hoi" value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Hỏi về Lạng Sơn…" className="o-nhap min-w-0 flex-1" />
        <button type="submit" disabled={!hydrated || busy || !input.trim()} className="nut nut-do disabled:cursor-not-allowed disabled:opacity-50">Gửi</button>
      </form>
    </div>
  );
}

function AnswerSources({ sources, related, unsupportedNumbers, model }: Extract<Msg, { role: "ai" }>) {
  // Không có tư liệu thì máy chủ không gọi AI, nên không có nguồn để ghi.
  if (model === null) return null;
  const list = sources.length ? sources : related;
  return (
    <div className="mt-3 border-t border-muc/15 pt-2 text-sm">
      {unsupportedNumbers.length > 0 && (
        <p className="mb-2 border-l-2 border-do pl-3">Con số không thấy trong tư liệu của bảo tàng: {unsupportedNumbers.join(", ")}. Hãy kiểm tra lại.</p>
      )}
      <p>{sources.length ? "Tư liệu đã dẫn:" : "Câu trả lời không dẫn mục nào. Tư liệu gần nhất:"}</p>
      <ul>
        {list.map((s, i) => (
          <li key={s.id}>{sources.length > 0 && `[${i + 1}] `}<Link className="underline underline-offset-2" href={s.href}>{s.name}</Link>{!s.verified && " (chưa kiểm chứng)"}</li>
        ))}
      </ul>
    </div>
  );
}
