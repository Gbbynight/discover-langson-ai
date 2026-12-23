"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { PLACES } from "@/lib/places";
import { makeQuiz, type Question } from "@/lib/quiz";

export function NameQuiz() {
  const [quiz, setQuiz] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const panel = useRef<HTMLDivElement>(null);

  function start() {
    setQuiz(makeQuiz(PLACES));
    setIndex(0);
    setPicked(null);
    setScore(0);
    panel.current?.focus();
  }
  function pick(id: string) {
    if (picked) return;
    setPicked(id);
    if (id === quiz[index].placeId) setScore((s) => s + 1);
  }
  function next() {
    setIndex((i) => i + 1);
    setPicked(null);
    panel.current?.focus();
  }

  const q = quiz[index];
  return (
    <div ref={panel} tabIndex={-1} className="border-t-2 border-vang bg-white p-5 outline-none sm:p-8">
      {quiz.length === 0 ? (
        <>
          <p className="text-lg">Năm câu, mỗi câu là một đoạn mô tả đã che tên.</p>
          <button type="button" onClick={start} className="nut nut-do mt-4">Bắt đầu</button>
        </>
      ) : q ? (
        <>
          <p>Câu {index + 1} trên {quiz.length}</p>
          <p className="my-4 font-serif text-xl leading-relaxed text-rung sm:text-2xl">{q.clue}</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {q.options.map((o) => {
              const right = picked && o.id === q.placeId;
              const wrong = picked === o.id && !right;
              return (
                <li key={o.id}>
                  <button type="button" onClick={() => pick(o.id)} aria-disabled={!!picked} className={`min-h-12 w-full rounded-[3px] border px-4 py-3 text-left ${right ? "border-rung bg-rung text-white" : wrong ? "border-do bg-do text-white" : `border-muc/35 ${picked ? "" : "hover:bg-kem"}`}`}>
                    {o.name}{right && " (đáp án)"}{wrong && " (chưa đúng)"}
                  </button>
                </li>
              );
            })}
          </ul>
          <div aria-live="polite">
            {picked && (
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <p className="font-semibold">{picked === q.placeId ? "Đúng rồi." : "Chưa đúng."}</p>
                <button type="button" onClick={next} className="nut nut-do">{index + 1 < quiz.length ? "Câu tiếp theo" : "Xem kết quả"}</button>
                <Link href={`/kham-pha/${q.placeId}`} target="_blank" className="lien-ket">Đọc tư liệu</Link>
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <p className="font-serif text-2xl text-rung">Bạn đúng {score} trên {quiz.length} câu.</p>
          <button type="button" onClick={start} className="nut nut-do mt-4">Chơi lượt mới</button>
        </>
      )}
    </div>
  );
}
