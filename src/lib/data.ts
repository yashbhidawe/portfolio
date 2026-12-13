import type { Project, Experience } from "./types";

export const GITHUB_USERNAME = "yashbhidawe";

export const siteConfig = {
  fullName: "Yash Bhidawe",
  url: "https://www.itsokyash.online",
  headline: "Full-stack software engineer",
  location: "Pune, India",
  currentRole: "Software Engineer",
  currentCompany: "EaseMyExpo",
  currentCompanyUrl: "https://easemyexpo.com",
  bio: "I build AI tools that turn design briefs into editable 3D booths. I also work on real-time apps and search across multilingual sales calls.",
  resumeUrl: "/resume",
  email: "itsokyash@gmail.com",
  github: `https://github.com/${GITHUB_USERNAME}`,
  linkedin: "https://linkedin.com/in/itsokyash",
};

export const experienceData: Experience[] = [
  {
    title: "Nov 2025 – Present",
    company: siteConfig.currentCompany,
    role: siteConfig.currentRole,
    description:
      "Built an AI pipeline that turns a design brief into an editable 3D booth in 20 minutes, down from days. Shipped 35+ API route modules and built Leadline’s FastAPI backend for extracting leads from floor plans.",
  },
  {
    title: "Aug 2025 – Nov 2025",
    company: siteConfig.currentCompany,
    role: "Software Development Intern",
    description:
      "Reworked the OCR pipeline with OpenCV and Tesseract, cutting manual corrections by 90%.",
  },
  {
    title: "Jan 2024 – Jul 2025",
    company: "Freelance",
    role: "Frontend Developer",
    description:
      "Shipped 5+ React and Next.js apps with integrated payments for printing and event management clients.",
  },
  {
    title: "2023 – 2024",
    company: "Trillicorn Technology",
    role: "Frontend Intern",
    description:
      "Built responsive interfaces for nftOS with Next.js and Tailwind CSS.",
  },
];

export const education = {
  school: "Savitribai Phule Pune University",
  degree: "Bachelor of Business Administration in Computer Applications (BBA-CA)",
  date: "April 2025",
};

export const projects: Project[] = [
  {
    title: "Minutes",
    description:
      "A Chrome extension that takes meeting notes without sending a bot into the call. Whisper transcribes the audio, and Gemini answers questions with links to the exact moment in the recording.",
    link: "https://minutes.itsokyash.online",
    github: "https://github.com/yashbhidawe/minutes",
  },
  {
    title: "Live Auctions",
    description:
      "A React Native app for bidding during live video auctions. Agora handles video, Redis and WebSockets sync bids, and PostgreSQL transactions keep concurrent bids consistent.",
    link: "https://expo.dev/accounts/itsokyash/projects/live-auction/builds/53493fe0-3a46-447e-a86b-e1e7c464ebc7",
    github: "https://github.com/yashbhidawe/Live-Auction-Server",
    clientGithub: "https://github.com/yashbhidawe/Live-Auction-Client",
  },
  {
    title: "GuidenaHQ",
    description: "A one-on-one mentorship platform with requests, real-time chat and video meetings.",
    link: "https://guidenahq.vercel.app/",
    github: "https://github.com/yashbhidawe/GuidenaHQ",
  },
  {
    title: "StallScan",
    description: "Extracts stall numbers, dimensions and company details from exhibition floor plans using OCR and language models.",
    link: "https://stallscan.vercel.app/",
  },
  {
    title: "Printi.in",
    description: "A custom printing storefront with an admin dashboard for print businesses.",
    link: "https://printi.in",
    github: "https://github.com/yashbhidawe/printi.in",
  },
  {
    title: "Tinder For Geeks",
    description: "A developer matchmaking app with profile swipes and real-time chat.",
    link: "https://tinder-for-geeks.vercel.app",
    github: "https://github.com/yashbhidawe/devTinder",
  },
  {
    title: "Trillicorn Technology",
    description: "A responsive landing page for a technology startup.",
    link: "https://trillicorn-technology.vercel.app/",
  },
  {
    title: "Vakratund Advertisings",
    description: "A mobile-first website for a branding and digital marketing agency.",
    link: "https://www.vakratundaadvertising.com/",
  },
];

export const skills = {
  Languages: ["TypeScript", "JavaScript", "Python"],
  Backend: ["Node.js", "NestJS", "Hono", "FastAPI", "WebSockets"],
  "AI & ML": ["RAG", "Gemini API", "Whisper", "OpenCV", "Tesseract"],
  Frontend: ["React", "Next.js", "React Three Fiber", "React Native", "Tailwind CSS"],
  "Databases & DevOps": ["PostgreSQL", "MongoDB", "Redis", "Docker", "GitHub Actions (CI/CD)", "Cloudflare R2", "Oracle Cloud", "Vercel"],
};
