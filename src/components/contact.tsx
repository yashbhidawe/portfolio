import { ArrowUp } from "lucide-react";
import { siteConfig } from "@/lib/data";

export default function Contact() {
  return (
    <footer id="contact" className="links">
      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      <a href="https://x.com/itsokyash_">X</a>
      <a href="https://www.instagram.com/itsokyash_/">Instagram</a>
      <a href="#top" aria-label="Back to top"><ArrowUp size={16} aria-hidden /></a>
    </footer>
  );
}
