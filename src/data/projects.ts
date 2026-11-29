export type Project = {
  index: string;
  name: string;
  summary: string;
  tech: string[];
  role: string;
  year: string;
  href: string;
  cta: string;
  image: string;
  imageAlt: string;
};

/** Real selected work — replace copy, links or images as products evolve. */
export const projects: Project[] = [
  {
    index: "01",
    name: "Cipherly",
    summary:
      "A privacy-focused real-time messaging platform built around secure communication, private conversations, and client-side encryption architecture.",
    tech: ["React", "TypeScript", "Supabase", "Firebase Auth", "Realtime", "IndexedDB", "NaCl"],
    role: "Design + Full-stack",
    year: "2026",
    href: "https://cipherlychat.com/",
    cta: "Visit Cipherly",
    image: "",
    imageAlt: "Cipherly secure messaging interface",
  },
  {
    index: "02",
    name: "OppGenie",
    summary:
      "An AI-powered opportunity discovery platform that helps students, developers, and early-career professionals find relevant hackathons, internships, jobs, scholarships, fellowships, and competitions.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Gemini API", "pgvector"],
    role: "Lead Engineer",
    year: "2025",
    href: "https://oppgenie.vercel.app/",
    cta: "Explore OppGenie",
    image: "",
    imageAlt: "OppGenie opportunity discovery dashboard",
  },
  {
    index: "03",
    name: "ClientFlow",
    summary:
      "A web-based client and project management platform that organizes client work, projects, and workflows in one place.",
    tech: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    role: "Product Engineer",
    year: "2025",
    href: "https://clientflow-wf6a.vercel.app/#/projects",
    cta: "Open ClientFlow",
    image: "",
    imageAlt: "ClientFlow project management dashboard",
  },
];
