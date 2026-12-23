import { NextResponse } from "next/server";
import { readAiConfig } from "@/lib/ai-config";
import { KNOWLEDGE } from "@/lib/knowledge";

export const dynamic = "force-dynamic";

/** Tình trạng cấu hình trợ lý. Chỉ cho biết có khóa hay chưa, không bao giờ trả về khóa. */
export function GET() {
  const { apiKey, model, modelSource } = readAiConfig(process.env);
  return NextResponse.json(
    { aiConfigured: Boolean(apiKey), model, modelSource, items: KNOWLEDGE.length, verifiedItems: KNOWLEDGE.filter((k) => k.verified).length },
    { headers: { "cache-control": "no-store" } },
  );
}
