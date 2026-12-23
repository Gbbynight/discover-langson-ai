import { z } from "zod";
import { PLACES, type Place } from "./places";
import { searchPlaces } from "./search";
import { buildSystemPrompt } from "./prompt";

export const ChatInput = z.object({
  message: z.string().trim().min(1, "Hãy nhập câu hỏi.").max(500, "Câu hỏi tối đa 500 ký tự."),
});

export type ChatResult =
  | { ok: true; answer: string; sources: { id: string; name: string; verified: boolean }[] }
  | { ok: false; status: number; code: string; message: string };

export type ChatDeps = {
  apiKey: string | undefined;
  model: string;
  fetchFn: typeof fetch;
  places?: Place[];
};

/** Xử lý một câu hỏi: kiểm tra đầu vào → tìm dữ liệu liên quan → gọi AI → trả lời kèm nguồn. */
export async function handleChat(body: unknown, deps: ChatDeps): Promise<ChatResult> {
  const parsed = ChatInput.safeParse(body);
  if (!parsed.success) {
    return { ok: false, status: 400, code: "INVALID_INPUT", message: parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ." };
  }
  if (!deps.apiKey) {
    // Không giả lập câu trả lời khi chưa có khóa AI.
    return { ok: false, status: 503, code: "AI_NOT_CONFIGURED", message: "Trợ lý AI chưa được cấu hình (thiếu GEMINI_API_KEY trên máy chủ)." };
  }

  const found = searchPlaces(parsed.data.message, deps.places ?? PLACES).map((s) => s.place);
  const system = buildSystemPrompt(found);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    const res = await deps.fetchFn(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(deps.model)}:generateContent`,
      {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": deps.apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: parsed.data.message }] }],
          // Phần "suy nghĩ" của mô hình cũng tính vào giới hạn này, đặt quá thấp thì câu trả lời bị cụt.
          generationConfig: { maxOutputTokens: 2048 },
        }),
        signal: controller.signal,
      },
    );
    if (res.status === 404) {
      return { ok: false, status: 502, code: "AI_MODEL_NOT_FOUND", message: "Mô hình AI đang cấu hình không còn dùng được. Quản trị viên cần đổi biến AI_MODEL trên máy chủ." };
    }
    if (!res.ok) {
      return { ok: false, status: 502, code: "AI_ERROR", message: `Dịch vụ AI báo lỗi (${res.status}). Vui lòng thử lại sau.` };
    }
    const json = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const answer = json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("").trim();
    if (!answer) {
      return { ok: false, status: 502, code: "AI_EMPTY", message: "AI không trả lời được câu này. Hãy hỏi theo cách khác." };
    }
    return { ok: true, answer, sources: found.map((p) => ({ id: p.id, name: p.name, verified: p.verified })) };
  } catch {
    return { ok: false, status: 504, code: "AI_TIMEOUT", message: "Kết nối AI quá lâu hoặc bị gián đoạn. Vui lòng thử lại." };
  } finally {
    clearTimeout(timer);
  }
}
