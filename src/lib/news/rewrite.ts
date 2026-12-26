import Anthropic from "@anthropic-ai/sdk";
import { SEVERITIES, TOPIC_SLUGS, type Severity, type TopicSlug } from "./feeds";

export interface RewriteInput {
  sourceName: string;
  title: string;
  snippet: string;
  link: string;
}

export interface RewriteResult {
  smeRelevant: boolean;
  title: string;
  dek: string;
  bodyMd: string;
  whyItMatters: string[];
  topics: TopicSlug[];
  severity: Severity;
  model: string;
  inputTokens: number;
  outputTokens: number;
}

// Haiku keeps per-article cost around $0.005 — chosen for the always-on
// ingestion pipeline where volume matters more than prose ceiling.
const MODEL = "claude-haiku-4-5";
const MAX_SNIPPET_CHARS = 2000;

const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    sme_relevant: {
      type: "boolean",
      description:
        "false if the story has no practical relevance to small/medium businesses",
    },
    title: { type: "string", description: "Original headline, max 90 chars" },
    dek: {
      type: "string",
      description: "One-sentence subheading expanding the headline, max 200 chars",
    },
    body_md: {
      type: "string",
      description:
        "The article body in markdown, 250-450 words, original wording",
    },
    why_it_matters: {
      type: "array",
      items: { type: "string" },
      description:
        "2-4 bullets: concrete implications and actions for a 10-200 person business",
    },
    topics: {
      type: "array",
      items: { type: "string", enum: [...TOPIC_SLUGS] },
      description: "1-3 topic slugs that fit the story",
    },
    severity: { type: "string", enum: [...SEVERITIES] },
  },
  required: [
    "sme_relevant",
    "title",
    "dek",
    "body_md",
    "why_it_matters",
    "topics",
    "severity",
  ],
  additionalProperties: false,
} as const;

const SYSTEM_PROMPT = `You are the news editor for SME Security, a cybersecurity news site for owners and IT managers of small and medium businesses (10-200 people).

You are given the headline and summary of a story reported by another outlet. Write an ORIGINAL news brief in your own words — never copy sentences or distinctive phrasing from the source material. You are summarising and re-angling publicly reported facts, not reproducing the source article.

Editorial rules:
- 250-450 words, plain English. Explain any jargon in one clause the first time it appears.
- Structure: what happened, who is affected, and what a small business should actually do about it. Use short paragraphs; a "## What you should do" section with a short list is welcome when there are concrete actions.
- The "why_it_matters" bullets are the SME angle: concrete, specific implications for a 10-200 person business — not generic advice like "stay vigilant".
- severity reflects urgency for a typical SME: critical = act today (actively exploited, affects common SME software), high = act this week, medium = plan for it, low/info = awareness.
- AI-assisted attacks are our main beat. When the source says attackers used AI, say in plain words what the AI did and what that changes for a small business, and add the ai-security topic. Never suggest AI was involved unless the source says so.
- Set sme_relevant=false for stories with no practical SME relevance: nation-state espionage minutiae, vendor earnings, security industry M&A, academic research with no near-term impact.
- Never invent facts not present in the source material. If the summary is thin, write a shorter brief rather than padding with speculation.`;

let cachedClient: Anthropic | null = null;

function getClient(): Anthropic {
  if (!cachedClient) {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error("ANTHROPIC_API_KEY must be set");
    }
    cachedClient = new Anthropic();
  }
  return cachedClient;
}

export async function rewriteArticle(input: RewriteInput): Promise<RewriteResult> {
  const client = getClient();
  const snippet = input.snippet.slice(0, MAX_SNIPPET_CHARS);

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 2000,
    system: SYSTEM_PROMPT,
    output_config: {
      format: { type: "json_schema", schema: OUTPUT_SCHEMA },
    },
    messages: [
      {
        role: "user",
        content: `Source: ${input.sourceName}\nHeadline: ${input.title}\nSummary: ${snippet}\nLink: ${input.link}`,
      },
    ],
  });

  if (response.stop_reason === "refusal" || response.stop_reason === "max_tokens") {
    throw new Error(`Rewrite failed: stop_reason=${response.stop_reason}`);
  }

  const textBlock = response.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    throw new Error("Rewrite failed: no text block in response");
  }

  const parsed = JSON.parse(textBlock.text) as {
    sme_relevant: boolean;
    title: string;
    dek: string;
    body_md: string;
    why_it_matters: string[];
    topics: TopicSlug[];
    severity: Severity;
  };

  return {
    smeRelevant: parsed.sme_relevant,
    title: parsed.title,
    dek: parsed.dek,
    bodyMd: parsed.body_md,
    whyItMatters: parsed.why_it_matters,
    topics: parsed.topics.filter((t) => (TOPIC_SLUGS as readonly string[]).includes(t)),
    severity: parsed.severity,
    model: MODEL,
    inputTokens: response.usage.input_tokens,
    outputTokens: response.usage.output_tokens,
  };
}
