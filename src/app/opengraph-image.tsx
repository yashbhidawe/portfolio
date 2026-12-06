import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/data";

export const alt = `${siteConfig.fullName} — Full-Stack Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Built from siteConfig at build time, so it stays in sync with the site.
export default function OpengraphImage() {
  const host = new URL(siteConfig.url).host;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#fbf9f5",
          color: "#30332e",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{siteConfig.fullName}</div>
          <div style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase", opacity: 0.5 }}>
            {`${siteConfig.currentRole} @ ${siteConfig.currentCompany} · ${siteConfig.location}`}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.15, letterSpacing: -1 }}>
          {siteConfig.headline.split("\n").map((line) => (
            <div key={line}>{line.trim()}</div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 26 }}>
          <div style={{ opacity: 0.6, maxWidth: 820 }}>{siteConfig.bio}</div>
          <div style={{ color: "#5a6a8c", fontWeight: 700 }}>{host}</div>
        </div>
      </div>
    ),
    size,
  );
}
