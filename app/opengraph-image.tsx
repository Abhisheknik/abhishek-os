import { ImageResponse } from "next/og";

export const alt = "Abhishek Nikam | Full Stack .NET Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0A0A0B",
          color: "#F4F1EA",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #222226",
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #222226",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            <span style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "0.08em" }}>
              ABHISHEK NIKAM
            </span>
          </div>
          <span style={{ fontSize: "18px", color: "#8E8B84" }}>
            Pune, India &bull; Open to Work
          </span>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "16px",
              color: "#10B981",
              letterSpacing: "0.1em",
              fontWeight: 600,
            }}
          >
            <span>FULL STACK .NET ENGINEER &bull; C# / .NET 8 &amp; 9 &bull; ANGULAR 19</span>
          </div>

          <div
            style={{
              fontSize: "58px",
              lineHeight: 1.08,
              fontWeight: 400,
              letterSpacing: "-0.02em",
              color: "#F4F1EA",
            }}
          >
            Building resilient backend systems &amp; thoughtful digital experiences.
          </div>
        </div>

        {/* Bottom 3-Column Metrics Strip */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            backgroundColor: "#111113",
            border: "1px solid #222226",
            borderRadius: "16px",
            padding: "24px 28px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: "6px" }}>
            <span style={{ fontSize: "13px", color: "#8E8B84", letterSpacing: "0.08em" }}>
              CORE STACK
            </span>
            <span style={{ fontSize: "22px", color: "#F4F1EA", fontWeight: 600 }}>
              .NET 8/9, C# &amp; Angular 19
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "6px",
              borderLeft: "1px solid #222226",
              paddingLeft: "24px",
            }}
          >
            <span style={{ fontSize: "13px", color: "#8E8B84", letterSpacing: "0.08em" }}>
              PRODUCTION SCALE
            </span>
            <span style={{ fontSize: "22px", color: "#10B981", fontWeight: 600 }}>
              20,000+ Candidates at iMocha
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "6px",
              borderLeft: "1px solid #222226",
              paddingLeft: "24px",
            }}
          >
            <span style={{ fontSize: "13px", color: "#8E8B84", letterSpacing: "0.08em" }}>
              OPEN SOURCE
            </span>
            <span style={{ fontSize: "22px", color: "#F59E0B", fontWeight: 600 }}>
              VigilHook (&lt;1ms Repair)
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
