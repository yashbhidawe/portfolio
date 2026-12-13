"use client";

import dynamic from "next/dynamic";
import { GITHUB_USERNAME, siteConfig } from "@/lib/data";

// The calendar's initial date range depends on the browser's local time.
const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  { ssr: false, loading: () => <div className="h-32" /> },
);

export default function GitHubGraph() {
  return (
    <section>
      <div className="row">
        <h2><a href={siteConfig.github}>GitHub</a></h2>
        <div className="links">
          <a href="https://wakatime.com/@16826cb0-56ce-4a6e-b9c9-768be250881b">WakaTime</a>
        </div>
      </div>
      <GitHubCalendar
        username={GITHUB_USERNAME}
        blockSize={9}
        blockMargin={3}
        fontSize={12}
        colorScheme="dark"
        theme={{ dark: ["#232325", "#414144", "#707074", "#a1a1a5", "#dfdfe1"] }}
        showColorLegend={false}
        errorMessage="See my latest contributions on GitHub."
      />
    </section>
  );
}
