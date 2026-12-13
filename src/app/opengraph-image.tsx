import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const alt = `${siteConfig.fullName} — Full-Stack Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", padding: 96, display: "flex",
        flexDirection: "column", justifyContent: "center", gap: 24,
        background: "#101011", color: "#efefef",
      }}>
        <div style={{ fontSize: 86, letterSpacing: -4 }}>{siteConfig.fullName}</div>
        <div style={{ fontSize: 36, color: "#b5b5b8" }}>
          {`${siteConfig.headline} at ${siteConfig.currentCompany} · ${siteConfig.location}`}
        </div>
      </div>
    ),
    size,
  );
}
