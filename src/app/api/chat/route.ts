import { NextResponse } from "next/server";
import { FALLBACK_MODELS, readAiConfig } from "@/lib/ai-config";
import { handleChat } from "@/lib/chat";
import { allow } from "@/lib/rate-limit";

export const runtime = "nodejs";

/** Trình duyệt gửi Origin "null" hoặc sai định dạng thì coi như không cùng trang. */
function sameOrigin(origin: string, host: string): boolean {
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  // Chỉ nhận yêu cầu từ chính trang web này.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && !sameOrigin(origin, host)) {
    return NextResponse.json({ code: "FORBIDDEN", message: "Yêu cầu không hợp lệ." }, { status: 403 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allow(ip)) {
    return NextResponse.json({ code: "RATE_LIMITED", message: "Bạn hỏi nhanh quá, hãy chờ một phút rồi hỏi tiếp." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ code: "INVALID_INPUT", message: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const { apiKey, model } = readAiConfig(process.env);
  const result = await handleChat(body, { apiKey, model, fallbackModels: FALLBACK_MODELS, fetchFn: fetch });
  if (!result.ok) {
    // Nhật ký chỉ có mã lỗi và tên mô hình, không có khóa và không có câu hỏi.
    if (result.status >= 500) console.error("[tro-ly]", result.code, result.detail ?? "");
    return NextResponse.json({ code: result.code, message: result.message }, { status: result.status });
  }
  const { answer, sources, related, unsupportedNumbers, model: usedModel } = result;
  return NextResponse.json({ answer, sources, related, unsupportedNumbers, model: usedModel });
}
