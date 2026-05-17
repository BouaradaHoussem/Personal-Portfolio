export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  mode: "On-site" | "Remote" | "Hybrid";
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "EY (Ernst & Young)",
    role: "Cybersecurity Intern — Reconnaissance Pipeline",
    period: "Aug 2025 — Sep 2025",
    location: "Tunis, Tunisia",
    mode: "On-site",
    summary:
      "Built an end-to-end reconnaissance pipeline used by the offensive-security team to scope external attack surface for client engagements.",
    highlights: [
      "Orchestrated Subfinder, dnsx, httpx and Naabu into a single Python pipeline with structured JSON output.",
      "Added reverse-IP enrichment and a self-contained HTML dashboard so consultants can triage results without extra tooling.",
      "Tuned concurrency and timeouts to keep large-domain scans both fast and reliable.",
    ],
    stack: [
      "Python",
      "Subfinder",
      "httpx",
      "dnsx",
      "Naabu",
      "Tailwind",
      "Alpine.js",
    ],
  },
  {
    company: "Pwn & Patch",
    role: "Cybersecurity Intern — AI Pentesting",
    period: "Jun 2025 — Aug 2025",
    location: "Remote",
    mode: "Remote",
    summary:
      "Co-developed XBO3, an AI-assisted web pentest agent that combines scope-aware scanning with graph-based vulnerability analysis.",
    highlights: [
      "Implemented detection modules for XSS, SQLi, SSRF, IDOR, CSRF, XXE and command injection (100+ payloads per class).",
      "Built a FastAPI backend and a React/Next.js frontend with real-time SSE scan progress.",
      "Persisted findings in Neo4j to enable relationship queries between assets, weaknesses and exploitation chains.",
    ],
    stack: ["Python", "FastAPI", "React", "Next.js", "Neo4j", "Groq LLM"],
  },
];
