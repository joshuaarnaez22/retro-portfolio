export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  features: string[];
  github?: string;
  live?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: "cryptosage",
    name: "CryptoSage",
    description:
      "AI-powered cryptocurrency intelligence platform that aggregates real-time news, analyzes market conditions with technical indicators, and provides actionable entry/exit signals for crypto trading.",
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Claude AI",
      "TailwindCSS",
      "Redis",
    ],
    features: [
      "AI-powered entry/exit signals",
      "News aggregation with sentiment analysis",
      "Fear & Greed Index dashboard",
      "Portfolio tracker with P&L",
      "Conversational AI chat",
    ],
  },
  {
    id: "vibe-tattoo",
    name: "Tattoo AI Studio",
    description:
      "Full-stack application for generating custom tattoo designs using AI and previewing them on your body with 3D visualization before committing to ink.",
    techStack: [
      "Next.js",
      "Three.js",
      "React Three Fiber",
      "OpenAI",
      "Gemini",
      "Prisma",
      "Clerk",
    ],
    features: [
      "AI tattoo generation",
      "3D body visualization",
      "Interactive design placement",
      "Style-based generation",
      "Design gallery",
    ],
  },
  {
    id: "healthmind-ai",
    name: "HealthMind AI",
    description:
      "AI-powered health companion that provides symptom checking, mental health support, vitals tracking, and personalized wellness recommendations.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "OpenAI",
      "TailwindCSS",
      "shadcn/ui",
    ],
    features: [
      "AI symptom analysis",
      "Vitals tracking dashboard",
      "Mood journaling",
      "Personalized recommendations",
      "Trend detection",
    ],
    github: "https://github.com/joshuaarnaez22/healthmind-ai",
    live: "https://healthmind-ai.vercel.app",
  },
  {
    id: "job-scraper",
    name: "Remote Jobs Scraper",
    description:
      "Automated job monitoring tool that scrapes multiple job boards for remote positions and sends email notifications when matching jobs are found.",
    techStack: [
      "Next.js",
      "TypeScript",
      "Cheerio",
      "Prisma",
      "Resend",
      "OpenAI",
    ],
    features: [
      "Multi-site scraping",
      "AI relevance scoring",
      "Cover letter generator",
      "Email notifications",
      "Advanced filtering",
    ],
  },
  {
    id: "lms-project",
    name: "LMS Platform",
    description:
      "Learning Management System for online education enabling course creation, management, and delivery with a modern interface for instructors and students.",
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "Prisma", "Vercel"],
    features: [
      "Course management",
      "Student dashboard",
      "Progress tracking",
      "Content delivery",
      "Responsive design",
    ],
    github: "https://github.com/joshuaarnaez22/lms-project",
    live: "https://lms-project-five.vercel.app",
  },
  {
    id: "stream-hub",
    name: "Stream Hub",
    description:
      "Media streaming platform built for video and audio content consumption with an optimized modern interface.",
    techStack: ["Next.js", "TypeScript", "TailwindCSS", "Vercel"],
    features: [
      "Media streaming",
      "Responsive player",
      "Content browsing",
      "Optimized loading",
    ],
    github: "https://github.com/joshuaarnaez22/stream-hub",
    live: "https://stream-hub-mu.vercel.app",
  },
  {
    id: "guild-chat",
    name: "Guild Chat",
    description:
      "Real-time chat application inspired by Discord with guild/server-based communities and channel-based messaging.",
    techStack: ["Next.js", "TypeScript", "WebSockets", "TailwindCSS", "Vercel"],
    features: [
      "Real-time messaging",
      "Guild/server system",
      "Text channels",
      "Community features",
    ],
    github: "https://github.com/joshuaarnaez22/guild-chat",
    live: "https://guild-chat.vercel.app",
  },
];
