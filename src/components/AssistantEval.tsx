"use client";
import { useEffect, useState } from "react";
import { EVAL_CASES, judge, type EvalAnswer } from "@/lib/ai-eval";

type Status = { aiConfigured: boolean; model: string; modelSource: "AI_MODEL" | "mac-dinh"; items: number; verifiedItems: number };
type Row = { question: string; answer: string; sources: string; model: string; problems: string[] };

// Trợ lý giới hạn 10 câu mỗi phút.
const GAP_MS = 7000;

export function AssistantEval() {
  const [status, setStatus] = useState<Status | null>(null);
  const [statusError, setStatusError] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [running, setRunning] = useState(false);
  const [startedAt, setStartedAt] = useState("");

  useEffect(() => {
    fetch("/api/trang-thai").then((r) => r.json()).then(setStatus).catch(() => setStatusError(true));
  }, []);

  async function run() {
    setRunning(true);
    setRows([]);
    setStartedAt(new Date().toLocaleString("vi-VN"));
    for (const [i, c] of EVAL_CASES.entries()) {
      if (i > 0) await new Promise((r) => setTimeout(r, GAP_MS));
      let row: Row;
      try {
        const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message: c.question }) });
        const data = await res.json();
        row = res.ok
          ? { question: c.question, answer: data.answer, sources: (data.sources as { name: string }[]).map((s) => s.name).join(", ") || "không", model: data.model ?? "không gọi AI", problems: judge(c, data as EvalAnswer) }
          : { question: c.question, answer: data.message, sources: "không", model: "không rõ", problems: [`Lỗi ${data.code}`] };
      } catch {
        row = { question: c.question, answer: "", sources: "không", model: "không rõ", problems: ["Không kết nối được máy chủ"] };
      }
      setRows((prev) => [...prev, row]);
    }
    setRunning(false);
  }

  const passed = rows.filter((r) => r.problems.length === 0).length;
  const done = !running && rows.length === EVAL_CASES.length;

  function download() {
    const text = [
      "# Kết quả kiểm thử trợ lý AI",
      "",
      `- Thời điểm: ${startedAt}`,
      `- Địa chỉ: ${location.origin}`,
      status ? `- Mô hình cấu hình: ${status.model} (${status.modelSource === "AI_MODEL" ? "do biến AI_MODEL đặt" : "mặc định trong mã nguồn"})` : "- Không đọc được cấu hình",
      `- Máy chấm đạt: ${passed}/${rows.length}`,
      "",
      ...rows.flatMap((r, i) => [`## ${i + 1}. ${r.question}`, "", r.answer, "", `- Mục đã dẫn: ${r.sources}`, `- Mô hình: ${r.model}`, `- Máy chấm: ${r.problems.join("; ") || "Đạt"}`, "- Nhóm nhận xét: ", ""]),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "ket-qua-kiem-thu-tro-ly.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <section aria-labelledby="cau-hinh" className="border-t-2 border-vang bg-white p-5 sm:p-8">
        <h2 id="cau-hinh" className="text-2xl font-semibold text-rung">Cấu hình trên máy chủ</h2>
        {status ? (
          <ul className="mt-3 list-disc pl-5 leading-relaxed">
            <li>Khóa AI: {status.aiConfigured ? "đã đặt" : "chưa đặt GEMINI_API_KEY cho bản này"}</li>
            <li>Mô hình: {status.model}, {status.modelSource === "AI_MODEL" ? "do biến AI_MODEL trên Vercel ghi đè" : "mặc định trong mã nguồn, AI_MODEL không ghi đè"}</li>
            <li>Tư liệu: {status.items} mục, đã kiểm chứng {status.verifiedItems}</li>
          </ul>
        ) : <p className="mt-3">{statusError ? "Không đọc được cấu hình." : "Đang đọc cấu hình…"}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={run} disabled={running || !status?.aiConfigured} className="nut nut-do disabled:cursor-not-allowed disabled:opacity-50">{running ? `Đang hỏi câu ${Math.min(rows.length + 1, EVAL_CASES.length)} trên ${EVAL_CASES.length}` : "Chạy kiểm thử"}</button>
          {done && <button type="button" onClick={download} className="nut nut-vien text-rung">Tải kết quả</button>}
        </div>
        <p className="mt-4 font-semibold" aria-live="polite">{done && `Máy chấm đạt ${passed} trên ${rows.length} câu.`}</p>
      </section>
      <ol className="mt-8 flex flex-col gap-5">
        {rows.map((r, i) => (
          <li key={r.question} className="border-t border-muc/25 pt-4">
            <h3 className="text-lg font-semibold text-rung">{i + 1}. {r.question}</h3>
            <p className="mt-1 whitespace-pre-wrap leading-relaxed">{r.answer}</p>
            <p className="mt-2 text-sm">Mục đã dẫn: {r.sources}. Mô hình: {r.model}.</p>
            <p className={`mt-1 font-semibold ${r.problems.length ? "text-do" : "text-rung"}`}>{r.problems.join("; ") || "Đạt"}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
