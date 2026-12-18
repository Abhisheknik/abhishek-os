import { ImageResponse } from "next/og";

export const alt = "Abhishek Waman Nikam | Full-Stack .NET & AI-Assisted Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#EAE7E1",
          color: "#1F1D1A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid rgba(31,29,26,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(31,29,26,0.12)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "6px",
                backgroundColor: "#B83A2D",
                color: "#F4F1EA",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              印
            </div>
            <span style={{ fontSize: "20px", fontWeight: 700, letterSpacing: "0.08em" }}>
              ABHISHEK WAMAN NIKAM
            </span>
          </div>
          <span style={{ fontSize: "17px", color: "#5A554E" }}>
            6-KEY INTERACTIVE PORTFOLIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "16px",
              color: "#B83A2D",
              letterSpacing: "0.12em",
              fontWeight: 600,
            }}
          >
            [1] HOME &bull; [2] WORK &bull; [3] EXP &bull; [4] PROJ &bull; [5] CRAFT &bull; [6] CONTACT
          </div>

          <div
            style={{
              fontSize: "54px",
              lineHeight: 1.08,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#1F1D1A",
            }}
          >
            Full-Stack .NET &amp; AI-Assisted Engineer.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            backgroundColor: "#F4F1EA",
            border: "1px solid rgba(31,29,26,0.12)",
            borderRadius: "14px",
            padding: "22px 26px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: "4px" }}>
            <span style={{ fontSize: "12px", color: "#5A554E" }}>STACK</span>
            <span style={{ fontSize: "20px", fontWeight: 600 }}>.NET 9, Angular 19, SQL</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "4px",
              borderLeft: "1px solid rgba(31,29,26,0.12)",
              paddingLeft: "20px",
            }}
          >
            <span style={{ fontSize: "12px", color: "#5A554E" }}>PRODUCTION</span>
            <span style={{ fontSize: "20px", fontWeight: 600, color: "#2D5A3F" }}>
              20,000+ Candidates at iMocha
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "4px",
              borderLeft: "1px solid rgba(31,29,26,0.12)",
              paddingLeft: "20px",
            }}
          >
            <span style={{ fontSize: "12px", color: "#5A554E" }}>OPEN SOURCE</span>
            <span style={{ fontSize: "20px", fontWeight: 600, color: "#B83A2D" }}>
              VigilHook (&lt;1ms Repair)
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
