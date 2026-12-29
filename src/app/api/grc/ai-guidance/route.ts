import { NextRequest, NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import Anthropic from "@anthropic-ai/sdk";
import { LIMIT_MESSAGE, formError, readJsonObject, text } from "@/lib/form-utils";
import { checkRateLimit, getClientIp } from "@/lib/tools/scan-utils";
import { getControlDefinition } from "@/lib/grc/frameworks";
import { COUNTRIES } from "@/lib/grc/regions";
import type { EmployeeRange, IndustryType } from "@/lib/grc/types";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// This endpoint is public and every new answer costs money, so:
// - callers can only pick from known values, never write any of the prompt
// - answers are stored and reused, so repeats cost nothing
// - there are hourly limits per visitor and overall
// The counters are per server instance. The hard ceiling is the monthly spend
// limit set on the key's workspace in the Claude Console.
const MAX_PER_VISITOR = 10;
const MAX_NEW_ANSWERS = 40;
const REUSE_SECONDS = 30 * 24 * 60 * 60;

const INDUSTRIES: Record<IndustryType, string> = {
  healthcare: "Healthcare",
  finance: "Finance",
  retail: "Retail",
  professional_services: "Professional services",
  manufacturing: "Manufacturing",
  technology: "Technology",
  education: "Education",
  government: "Government",
  legal: "Legal",
  hospitality: "Hospitality",
  construction: "Construction",
  other: "Not specified",
};
const SIZES: EmployeeRange[] = ["1-5", "6-20", "21-50", "51-200", "200+"];

class BusyError extends Error {}

const getGuidance = unstable_cache(
  async (controlId: string, industry: string, size: string, country: string) => {
    const control = getControlDefinition(controlId);
    if (!control) throw new Error(`Unknown control: ${controlId}`);
    if (!checkRateLimit("ai-guidance:all", MAX_NEW_ANSWERS)) throw new BusyError();

    const prompt = `You are a practical cybersecurity advisor helping a small or medium business implement a specific security control.

Business context:
- Industry: ${industry}
- Size: ${size} employees
- Country: ${country}

Security Control: ${control.code} — ${control.title}
Description: ${control.description}
Plain English: ${control.plain_english}

Provide practical, step-by-step implementation guidance tailored to this specific business. Your response must be concise and actionable.

Format your response with these sections:
**Why This Matters** (1-2 sentences specific to their industry)
**Implementation Steps** (numbered list, 4-6 concrete steps they can take this week)
**Low-Cost Tools** (2-3 free or cheap tools/services appropriate for their size)
**Evidence to Collect** (2-3 things they should document to prove compliance)
**Common Pitfalls** (1-2 mistakes to avoid)

Keep the tone practical and jargon-free. Assume limited IT resources.`;

    const client = new Anthropic({ maxRetries: 1, timeout: 45_000 });
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 800,
      messages: [{ role: "user", content: prompt }],
    });

    const guidance = message.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");
    // Throwing keeps an empty answer from being stored
    if (!guidance) throw new Error(`Empty answer (${message.stop_reason})`);
    return guidance;
  },
  ["grc-ai-guidance-v1"],
  { revalidate: REUSE_SECONDS }
);

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return formError("AI guidance isn't available right now.", 503);
  }

  const body = await readJsonObject(req);
  if (!body) return formError("Invalid request.", 400);

  const controlId = text(body.control_id);
  const industryKey = text(body.industry);
  const size = SIZES.find((s) => s === text(body.employee_count));
  const country = COUNTRIES.find((c) => c.code === text(body.country));

  if (
    !getControlDefinition(controlId) ||
    !Object.hasOwn(INDUSTRIES, industryKey) ||
    !size ||
    !country
  ) {
    return formError("Unknown control or business details.", 400);
  }
  if (!checkRateLimit(`ai-guidance:ip:${getClientIp(req)}`, MAX_PER_VISITOR)) {
    return formError(LIMIT_MESSAGE, 429);
  }

  try {
    const industry = INDUSTRIES[industryKey as IndustryType];
    const guidance = await getGuidance(controlId, industry, size, country.name);
    return NextResponse.json({ guidance });
  } catch (err) {
    if (err instanceof BusyError) {
      return formError("AI guidance is busy right now. Please try again in an hour.", 429);
    }
    console.error("AI guidance error:", err);
    return formError("Failed to generate guidance.", 502);
  }
}
