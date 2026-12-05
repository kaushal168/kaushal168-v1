import { ImageResponse } from "next/og";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

interface OgCardOptions {
  badge?: string;
  title: string;
  subtitle: string;
  footer?: string;
}

export function createOgImage({
  badge = "kaushalbaid.vercel.app",
  title,
  subtitle,
  footer = "Hyderabad, India  •  Wells Fargo  •  NIT Durgapur",
}: OgCardOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#020617",
          backgroundImage:
            "radial-gradient(circle at 88% 16%, rgba(59, 130, 246, 0.24), transparent 42%), radial-gradient(circle at 12% 88%, rgba(37, 99, 235, 0.14), transparent 40%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar: KB. logo + domain pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                backgroundColor: "#0f172a",
                border: "2px solid #1e293b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: "#f8fafc",
              }}
            >
              KB
              <span style={{ color: "#3b82f6" }}>.</span>
            </div>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 600,
                color: "#cbd5e1",
                letterSpacing: "-0.02em",
              }}
            >
              Kaushal Baid
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              border: "1px solid #1e293b",
              fontSize: "20px",
              color: "#94a3b8",
            }}
          >
            {badge}
          </div>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "1020px",
          }}
        >
          <div
            style={{
              fontSize: title.length > 42 ? "54px" : "66px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#f8fafc",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#94a3b8",
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1e293b",
            paddingTop: "24px",
            fontSize: "21px",
            color: "#64748b",
          }}
        >
          <span>{footer}</span>
          <span style={{ color: "#3b82f6", fontWeight: 600 }}>
            Java • Spring Boot • Kafka • Agentic AI
          </span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
