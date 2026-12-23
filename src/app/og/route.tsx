import { ImageResponse } from "next/og";

export const runtime = "edge";

/** Dynamic Open Graph card: /og?title=... */
export function GET(req: Request) {
  const title = (new URL(req.url).searchParams.get("title") || "Premium Stay. Feel at Home.").slice(0, 90);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#11120F", color: "#F7F3E9", fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 10, color: "#C9A76A" }}>AUREVIA STAYS</div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 24, color: "#DCC293" }}>
          <div style={{ width: 120, height: 1, background: "#C9A76A" }} />
          Premium Stay. Feel at Home.
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
