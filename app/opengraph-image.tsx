import { ImageResponse } from "next/og";
import { dict } from "@/lib/text";
import { site } from "@/lib/site";

// Link-preview image (Facebook, WhatsApp, iMessage, LinkedIn...), generated automatically.
export const alt = "Green Falcon Staffing — Huntington Park, CA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1F4D2B", color: "white", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, letterSpacing: 10, fontFamily: "serif" }}>GREEN FALCON</div>
          <div style={{ fontSize: 26, letterSpacing: 6, opacity: 0.85 }}>TEMPORARY STAFFING AGENCY</div>
        </div>
        <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}>{dict.home.heroTitle}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, opacity: 0.92 }}>
          <span>Huntington Park, CA</span>
          <span>{site.phoneDisplay}</span>
        </div>
      </div>
    ),
    size,
  );
}
