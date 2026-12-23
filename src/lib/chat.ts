import { z } from "zod";
import { cleanCitations, unsupportedNumbers } from "./grounding";
import { KNOWLEDGE, type KnowledgeItem } from "./knowledge";
import { searchPlaces } from "./search";
import { buildSystemPrompt } from "./prompt";

export const ChatInput = z.object({
  message: z.string().trim().min(1, "Hãy nhập câu hỏi.").max(500, "Câu hỏi tối đa 500 ký tự."),
});

export type ChatSource = { id: string; name: string; verified: boolean; href: string };

export type ChatResult =
  | {
      ok: true;
      answer: string;
      /** Mục mà câu trả lời đã dẫn, đúng thứ tự số [1], [2]… trong câu trả lời */
      sources: ChatSource[];
      /** Mục tìm được nhưng câu trả lời không dẫn */
      related: ChatSource[];
      /** Con số có trong câu trả lời nhưng không thấy trong tư liệu */
      unsupportedNumbers: string[];
      /** Mô hình đã trả lời; null nếu không cần gọi AI vì không có tư liệu */
      model: string | null;
    }
  | {
      ok: false;
      status: number;
      code: string;
      message: string;
      /** Chỉ để ghi nhật ký máy chủ, không gửi cho người dùng */
      detail?: { model: string; upstreamStatus: number };
    };

export type ChatDeps = {
  apiKey: string | undefined;
  model: string;
  /** Mô hình thử tiếp khi mô hình chính ngừng (404) hoặc quá tải (503) */
  fallbackModels?: string[];
  fetchFn: typeof fetch;
  places?: KnowledgeItem[];
  timeoutMs?: number;
};

export const NO_DATA_ANSWER =
  "Mình chưa tìm thấy tư liệu nào trong bảo tàng liên quan đến câu hỏi này, nên không trả lời để tránh nói sai. Bạn thử hỏi về danh thắng, di tích, lễ hội hoặc món ăn của Lạng Sơn nhé.";

type GeminiResponse = {
  candidates?: { finishReason?: string; content?: { parts?: { text?: string }[] } }[];
  promptFeedback?: { blockReason?: string };
};

const toSource = (p: KnowledgeItem): ChatSource => ({ id: p.id, name: p.name, verified: p.verified, href: p.href });

const fail = (status: number, code: string, message: string, detail?: { model: string; upstreamStatus: number }): ChatResult =>
  ({ ok: false, status, code, message, detail });

/** Đổi lỗi của Gemini thành thông báo dễ hiểu. Không chép nội dung lỗi gốc ra ngoài. */
async function upstreamError(res: Response, model: string): Promise<ChatResult> {
  const detail = { model, upstreamStatus: res.status };
  const body = await res.text().catch(() => "");
  if (res.status === 401 || res.status === 403 || (res.status === 400 && body.includes("API_KEY_INVALID"))) {
    return fail(502, "AI_KEY_INVALID", "Khóa AI trên máy chủ không hợp lệ hoặc chưa được cấp quyền. Quản trị viên cần kiểm tra GEMINI_API_KEY.", detail);
  }
  if (res.status === 402 || res.status === 429) {
    return fail(503, "AI_QUOTA", "Trợ lý AI đã dùng hết hạn mức trong lúc này. Hãy thử lại sau ít phút hoặc vào ngày mai.", detail);
  }
  if (res.status === 404) {
    return fail(502, "AI_MODEL_NOT_FOUND", "Mô hình AI đang cấu hình không còn dùng được. Quản trị viên cần đổi biến AI_MODEL trên máy chủ.", detail);
  }
  if (res.status === 503) {
    return fail(503, "AI_OVERLOADED", "Dịch vụ AI đang quá tải. Hãy thử lại sau ít phút.", detail);
  }
  return fail(502, "AI_ERROR", `Dịch vụ AI báo lỗi (${res.status}). Vui lòng thử lại sau.`, detail);
}

/** Xử lý một câu hỏi: kiểm tra đầu vào → tìm tư liệu → gọi AI → kiểm tra phần dẫn nguồn. */
export async function handleChat(body: unknown, deps: ChatDeps): Promise<ChatResult> {
  const parsed = ChatInput.safeParse(body);
  if (!parsed.success) return fail(400, "INVALID_INPUT", parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.");
  const apiKey = deps.apiKey?.trim();
  if (!apiKey) {
    // Không giả lập câu trả lời khi chưa có khóa AI.
    return fail(503, "AI_NOT_CONFIGURED", "Trợ lý AI chưa được cấu hình (thiếu GEMINI_API_KEY trên máy chủ).");
  }

  const question = parsed.data.message;
  const found = searchPlaces(question, deps.places ?? KNOWLEDGE).map((s) => s.place);
  if (found.length === 0) {
    // Không có tư liệu thì không gọi AI: AI không có gì để dựa vào và dễ bịa.
    return { ok: true, answer: NO_DATA_ANSWER, sources: [], related: [], unsupportedNumbers: [], model: null };
  }

  const system = buildSystemPrompt(found);
  const models = [...new Set([deps.model, ...(deps.fallbackModels ?? [])])];
  const signal = AbortSignal.timeout(deps.timeoutMs ?? 20_000);

  let error: ChatResult | undefined;
  for (const model of models) {
    try {
      const res = await deps.fetchFn(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: "user", parts: [{ text: question }] }],
            // Phần "suy nghĩ" của mô hình cũng tính vào giới hạn này, đặt quá thấp thì câu trả lời bị cụt.
            generationConfig: { maxOutputTokens: 2048 },
          }),
          signal,
        },
      );
      if (!res.ok) {
        const current = await upstreamError(res, model);
        // Giữ lỗi của mô hình chính để người quản trị biết cần sửa gì.
        error ??= current;
        if (res.status === 404 || res.status === 503) continue;
        return current;
      }

      const json = (await res.json()) as GeminiResponse;
      const candidate = json.candidates?.[0];
      const raw = candidate?.content?.parts?.map((p) => p.text ?? "").join("").trim();
      if (!raw) {
        const blocked = json.promptFeedback?.blockReason || candidate?.finishReason === "SAFETY";
        return blocked
          ? fail(422, "AI_BLOCKED", "AI từ chối câu hỏi này vì quy tắc an toàn. Hãy hỏi theo cách khác.")
          : fail(502, "AI_EMPTY", "AI không trả lời được câu này. Hãy hỏi theo cách khác.");
      }

      const { text, cited } = cleanCitations(raw, found.map((p) => p.id));
      return {
        ok: true,
        answer: candidate?.finishReason === "MAX_TOKENS" ? `${text}… (câu trả lời bị cắt vì quá dài)` : text,
        sources: cited.flatMap((id) => found.filter((p) => p.id === id).map(toSource)),
        related: found.filter((p) => !cited.includes(p.id)).map(toSource),
        unsupportedNumbers: unsupportedNumbers(text, `${system}\n${question}`),
        model,
      };
    } catch {
      return signal.aborted
        ? fail(504, "AI_TIMEOUT", "AI trả lời quá lâu. Vui lòng thử lại.")
        : fail(502, "AI_NETWORK", "Máy chủ không kết nối được dịch vụ AI. Vui lòng thử lại sau.");
    }
  }
  return error ?? fail(502, "AI_ERROR", "Dịch vụ AI báo lỗi. Vui lòng thử lại sau.");
}
