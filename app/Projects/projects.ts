import paceimg from "@/public/pace-demo.png";
import fintrackimg from "@/public/fintrack.png";
import readmeaiimg from "@/public/readmeai.png";
import chatimg from "@/public/retrochat.jpg";
import snapurlimg from "@/public/snapurl.png";
import braidimg from "@/public/braid.png";

export const projects = [
  {
    emoji: "🏃",
    name: "Pace",
    title: "Pace (Running Partner App)",
    link: "https://github.com/himanshuvkm/pace",
    image: paceimg,
    showFullImage: true,
    imageAlt: "Pace mobile screens for finding runners, managing invites, reviewing runs, and exploring routes",
    category: "Full Stack | Mobile",
    summary: "I built Pace so runners can find someone nearby who runs at their speed and fits their schedule. A single invite brings together the route, meeting spot, and start time.",
    description:
      "Pace lets runners filter nearby partners by pace and availability, draw a route or import a GPX file, and invite someone to join. I built the React Native app and Node.js backend, using WebSockets for live chat so partners can share a location pin or flag a late arrival.",
    tech: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "MongoDB", "WebSockets", "Leaflet"],
  },
  {
    emoji: "🔗",
    name: "SnapURL",
    summary: "I cut redirect latency from about 70 ms for a database lookup to under 10 ms on Redis cache hits. The service also tracks clicks and limits requests per IP.",
    title: "SnapURL (URL Shortener with Analytics)",
    demo: "https://snapurll.vercel.app",
    link: "https://github.com/himanshuvkm/snapurl",
    image: snapurlimg,
    imageAlt: "SnapURL homepage with a URL shortener and sample API request",
    category: "Full Stack | Backend-Heavy",
    description:
      "A production-grade URL shortener with sub-10ms Redis-cached redirects, click analytics (device breakdown + 7-day timeline), IP-based rate limiting, and JWT auth. Runs fully containerised with Docker and ships a 17-test Vitest suite with CI/CD on GitHub Actions.",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Docker",
      "JWT",
      "Vitest",
      "GitHub Actions",
    ],
  },
  {
    emoji: "🧬",
    name: "Braid",
    summary: "I built a collaborative editor with a custom RGA-based CRDT. It queues edits offline and merges them when the WebSocket reconnects.",
    title: "Braid (Real-Time Collaborative Editor)",
    link: "https://github.com/himanshuvkm/braid",
    demo: "https://braidd.vercel.app",
    image: braidimg,
    imageAlt: "Braid workspace preview with a shared document and collaborator cursors",
    category: "Full Stack | Distributed Systems",
    description:
      "A real-time collaborative document and code editor powered by a custom CRDT engine. Supports conflict-free concurrent editing with Lamport-clock-based causality, real-time synchronization, presence, and persistent document state.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "CRDT",
      "WebSockets",
      "Distributed Systems",
    ],
  },
  {
    emoji: "💸",
    title: "FinTrack (AI Personal Finance App)",
    link: "https://github.com/himanshuvkm/FinTrack",
    demo: "https://finnntrack.vercel.app",
    image: fintrackimg,
    imageAlt: "FinTrack homepage with options to get started or view features",
    category: "Full Stack | Personal",
    description:
      "An AI-powered personal finance tool for tracking expenses, budgets, automations, monthly insights, and dashboards with charts. Integrated with Clerk, Supabase, Prisma, Gemini AI, and Inngest.",
    tech: [
      "Next.js",
      "React",
      "Supabase",
      "Prisma",
      "Tailwind",
      "shadcn/ui",
      "Clerk",
      "Gemini AI",
      "Inngest",
    ],
  },
  
  {
    emoji: "📄",
    title: "ReadmeAi (AI README Generator)",
    link: "https://github.com/himanshuvkm/ReadmeAi",
    demo: "https://readmegen-pz8j.vercel.app/",
    image: readmeaiimg,
    imageAlt: "ReadmeAi form for generating a README from a GitHub repository URL",
    category: "Frontend + Backend",
    description:
      "A GitHub OAuth-powered tool that generates beautiful, structured READMEs using Gemini AI. Includes repo selection, templates, collaboration options, and automatic markdown formatting.",
    tech: ["React", "Node.js", "Express", "GitHub OAuth", "Gemini AI", "Vite"],
  },
  {
    emoji: "💬",
    title: "Retro_Chat",
    link: "https://github.com/himanshuvkm/ChatApplication",
    demo: "https://retrochat-beta.vercel.app",
    image: chatimg,
    imageAlt: "Retro_Chat conversation with a contact list, text messages and a shared image",
    category: "Frontend + Backend | MERN",
    description:
      "A retro-UI chat platform built with Socket.IO and JWT auth, featuring real-time chat, online users, protected routes, editable messages, image sharing, and emoji reactions.",
    tech: ["React", "Tailwind", "Node.js", "Express", "MongoDB", "Socket.IO"],
  },
];
