import { ImageResponse } from "next/og";
import { getArticleBySlug } from "@/lib/news/queries";

export const runtime = "edge";
export const alt = "SME Security News";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SEVERITY_COLORS: Record<string, string> = {
  critical: "#EF4444",
  high: "#F59E0B",
  medium: "#3B82F6",
  low: "#10B981",
  info: "#94A3B8",
};

export default async function OgImage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  const title = article?.title ?? "SME Security News";
  const severity = article?.severity ?? null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F172A",
          padding: 64,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            SME
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 700,
              color: "#3B82F6",
              marginLeft: -12,
            }}
          >
            Security
          </div>
          {severity && (
            <div
              style={{
                display: "flex",
                marginLeft: "auto",
                padding: "8px 24px",
                borderRadius: 9999,
                backgroundColor: SEVERITY_COLORS[severity] ?? "#3B82F6",
                color: "#FFFFFF",
                fontSize: 26,
                fontWeight: 600,
                textTransform: "uppercase",
              }}
            >
              {severity}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 80 ? 48 : 60,
            fontWeight: 700,
            color: "#FFFFFF",
            lineHeight: 1.2,
          }}
        >
          {title.slice(0, 140)}
        </div>

        <div style={{ display: "flex", fontSize: 26, color: "#94A3B8" }}>
          Cybersecurity news for small and medium businesses — smesecurity.com
        </div>
      </div>
    ),
    size
  );
}
