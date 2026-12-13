import Hero from "@/components/hero";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import GitHubGraph from "@/components/github-graph";
import Contact from "@/components/contact";

export default function Page() {
  return (
    <div className="page-shell" id="top">
      <Hero />
      <main>
        <Experience />
        <Projects />
        <Skills />
        <GitHubGraph />
      </main>
      <Contact />
    </div>
  );
}
