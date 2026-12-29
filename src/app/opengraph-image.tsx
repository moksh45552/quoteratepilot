import { ImageResponse } from "next/og";
export const alt = "QuoteRatePilot — clarity before coverage";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#edf5f0",
        padding: 85,
        color: "#102346",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 35, color: "#087A43", marginBottom: 30 }}>
        QuoteRatePilot
      </div>
      <div style={{ fontSize: 70, fontWeight: 700, lineHeight: 1.1 }}>
        Clarity before coverage.
      </div>
      <div style={{ fontSize: 30, marginTop: 30 }}>
        Auto & home insurance guides. Free comparison tools.
      </div>
    </div>,
    size,
  );
}
