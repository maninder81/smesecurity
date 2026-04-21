import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

export const dynamic = "force-dynamic";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "AI guidance not configured. Set ANTHROPIC_API_KEY in .env.local" },
      { status: 503 }
    );
  }

  let body: {
    control_code: string;
    control_title: string;
    control_description: string;
    plain_english: string;
    industry: string;
    employee_count: string;
    country: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const {
    control_code,
    control_title,
    control_description,
    plain_english,
    industry,
    employee_count,
    country,
  } = body;

  const prompt = `You are a practical cybersecurity advisor helping a small or medium business implement a specific security control.

Business context:
- Industry: ${industry}
- Size: ${employee_count} employees
- Country: ${country}

Security Control: ${control_code} — ${control_title}
Description: ${control_description}
Plain English: ${plain_english}

Provide practical, step-by-step implementation guidance tailored to this specific business. Your response must be concise and actionable.

Format your response with these sections:
**Why This Matters** (1-2 sentences specific to their industry)
**Implementation Steps** (numbered list, 4-6 concrete steps they can take this week)
**Low-Cost Tools** (2-3 free or cheap tools/services appropriate for their size)
**Evidence to Collect** (2-3 things they should document to prove compliance)
**Common Pitfalls** (1-2 mistakes to avoid)

Keep the tone practical and jargon-free. Assume limited IT resources.`;

  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 800,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");

    return NextResponse.json({ guidance: text });
  } catch (err) {
    console.error("AI guidance error:", err);
    return NextResponse.json(
      { error: "Failed to generate guidance" },
      { status: 500 }
    );
  }
}
