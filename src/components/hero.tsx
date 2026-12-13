import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { siteConfig } from "@/lib/data";
import heroImage from "@/assets/images/heroImage.png";

export default function Hero() {
  return (
    <header>
      <div className="profile">
        <Image src={heroImage} width={64} height={64} alt="" priority />
        <div>
          <h1>{siteConfig.fullName}</h1>
          <p>{siteConfig.headline} · {siteConfig.location}</p>
        </div>
      </div>
      <p className="bio">
        I work at <a href={siteConfig.currentCompanyUrl}>{siteConfig.currentCompany}</a>,
        where I build tools for designing exhibition booths in 3D. I also made{" "}
        <a href="#minutes">Minutes</a> to help sales teams search their calls in Hindi,
        English and Hinglish.
      </p>
      <nav className="links" aria-label="Résumé and contact">
        <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer">
          Résumé <ArrowUpRight size={15} aria-hidden />
        </a>
        <a href={siteConfig.github}><SiGithub size={15} aria-hidden /> GitHub</a>
        <a href={siteConfig.linkedin}><FaLinkedin size={15} aria-hidden /> LinkedIn</a>
        <a href={`mailto:${siteConfig.email}`}><Mail size={16} aria-hidden /> Email</a>
      </nav>
    </header>
  );
}
