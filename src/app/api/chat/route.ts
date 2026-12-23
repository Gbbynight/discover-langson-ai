import { NextResponse } from "next/server";
import { handleChat } from "@/lib/chat";
import { allow } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  // Chỉ nhận yêu cầu từ chính trang web này.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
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

  const result = await handleChat(body, {
    apiKey: process.env.GEMINI_API_KEY,
    model: process.env.AI_MODEL || "gemini-2.5-flash",
    fetchFn: fetch,
  });
  if (!result.ok) {
    return NextResponse.json({ code: result.code, message: result.message }, { status: result.status });
  }
  return NextResponse.json({ answer: result.answer, sources: result.sources });
}
