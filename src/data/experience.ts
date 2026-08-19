export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  mode: "On-site" | "Remote" | "Hybrid";
  summary: string;
  highlights: string[];
  stack: string[];
  repo?: string;
};

export const experience: Experience[] = [
  {
    company: "Sopra HR Software",
    role: "Cybersecurity Intern — AI-Assisted Penetration Testing",
    period: "Jun 2026 — Aug 2026",
    location: "Tunis, Tunisia",
    mode: "On-site",
    summary:
      "Built h-ploit, an autonomous multi-agent penetration testing framework chaining 14 specialized LangGraph agents over 9 MCP servers wrapping real offensive tools (nmap, httpx, katana, ffuf, dalfox, sqlmap, nuclei, amass, subfinder, hydra). LLM-driven prioritization and finding triage with deterministic fallbacks, validated with real, re-exploited findings against DVWA and Metasploitable2.",
    highlights: [
      "14-agent pipeline covering recon through exploitation validation and OWASP-mapped reporting.",
      "Every finding auto re-exploited into concrete evidence + copy-paste curl PoCs, cutting false positives.",
      "Built-in bug-bounty mode: WAF/CDN-aware fuzzing, CDN-edge filtering, LLM target selection.",
    ],
    stack: [
      "Python",
      "LangGraph",
      "MCP",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Groq LLM",
    ],
    repo: "https://github.com/BouaradaHoussem/h-ploit",
  },
  {
    company: "Wisec",
    role: "Pro-bono Security Audit",
    period: "May 2026",
    location: "Remote",
    mode: "Remote",
    summary:
      "Wisec, a French DevSecOps/supply-chain-security startup, had no budget for a professional pentest roughly three months before their first client launch. Arranged a mutual exchange: audited their infrastructure pre-launch in return for hands-on experience on a real production environment — all findings were fixed before their first client and are still in production today.",
    highlights: [
      "Critical SSRF vulnerability — identified and remediated pre-launch.",
      "JWT vulnerability in the authentication flow — fixed before go-live.",
      "Business logic flaw — surfaced and patched ahead of the first client.",
    ],
    stack: ["Web", "Infra"],
  },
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
