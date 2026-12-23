/** Mô hình Gemini 2.5 không còn mở cho khóa mới (báo lỗi 404), nên mặc định dùng bản 3.5 Flash-Lite. */
export const DEFAULT_MODEL = "gemini-3.5-flash-lite";
/** Dùng khi mô hình chính ngừng hoặc quá tải. */
export const FALLBACK_MODELS = [DEFAULT_MODEL, "gemini-3.1-flash-lite"];

/** Đọc cấu hình AI từ biến môi trường của máy chủ. */
export function readAiConfig(env: Record<string, string | undefined>) {
  const override = env.AI_MODEL?.trim();
  return {
    apiKey: env.GEMINI_API_KEY?.trim() || undefined,
    model: override || DEFAULT_MODEL,
    modelSource: override ? ("AI_MODEL" as const) : ("mac-dinh" as const),
  };
}
