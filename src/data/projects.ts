export type ProjectCategory =
  | "AI Security"
  | "Pentest Tooling"
  | "Cloud Security"
  | "Lab"
  | "Web";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  highlights: string[];
  repo?: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "xbo3-ai-pentest-agent",
    title: "XBO3 — AI Pentest Agent",
    tagline:
      "AI-assisted web pentest platform with scope-aware scanning and graph-based analysis.",
    description:
      "An end-to-end pentesting platform that auto-discovers program scope from security.txt, HackerOne, Bugcrowd and Intigriti, then drives detection modules for nine vulnerability classes. Findings land in Neo4j so analysts can query relationships between assets and weaknesses.",
    category: "AI Security",
    stack: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Neo4j",
      "Groq LLM",
      "Tailwind",
    ],
    highlights: [
      "9 vulnerability classes — XSS, SQLi, SSRF, CSRF, XXE, IDOR, LFI, auth bypass, command injection.",
      "Strict & soft scope modes — never tests an out-of-scope asset.",
      "Real-time SSE-driven scan progress and natural-language command interface.",
    ],
    repo: "https://github.com/BouaradaHoussem/AI-pentest-agent",
    featured: true,
  },
  {
    slug: "pentest-copilot-offline",
    title: "Pentest Copilot (Offline)",
    tagline:
      "Code-assisted pentest companion — turns static facts into prioritized exploit hypotheses.",
    description:
      "Not a SAST tool. The copilot ingests Java Spring Boot source, builds a call graph from HTTP endpoints to sinks, and uses deterministic exploitability scoring (plus an optional offline LLM) to produce a prioritized action list with verification checklists.",
    category: "AI Security",
    stack: ["Python", "Static analysis", "Local LLM", "Java Spring Boot"],
    highlights: [
      "Endpoint → sink reachability graph from raw source code.",
      "Deterministic exploitability scoring — defensible and explainable.",
      "Offline-first: zero data leaves the engagement environment.",
    ],
    repo: "https://github.com/BouaradaHoussem/pentest-copilot-offline",
    featured: true,
  },
  {
    slug: "recon-pipeline",
    title: "Recon Pipeline",
    tagline:
      "Multi-stage external reconnaissance with a self-contained HTML dashboard.",
    description:
      "A Python orchestrator stringing together subfinder, dnsx, httpx, naabu, katana and amass into a clean, repeatable pipeline. Output is enriched with reverse-IP data and rendered into an offline dashboard so consultants can triage hundreds of hosts at a glance.",
    category: "Pentest Tooling",
    stack: ["Python", "Bash", "Tailwind", "Alpine.js", "ProjectDiscovery"],
    highlights: [
      "Subdomains, DNS, HTTP probing, port scan and endpoint crawling in discrete phases.",
      "Auto-generated dashboard with technology, host and endpoint filtering.",
      "Tuned concurrency + timeouts for large-scope targets.",
    ],
    repo: "https://github.com/BouaradaHoussem/Recon",
    featured: true,
  },
  {
    slug: "sqli-testing-tool",
    title: "SQLi Testing Tool",
    tagline:
      "Subdomain-to-SQLi automation — one command from a root domain to vulnerable endpoints.",
    description:
      "Pipes Subfinder, httpx, Katana and Waybackurls into SQLMap to convert a root domain into a deduplicated list of parameterized endpoints, then tests them in either targeted or comprehensive mode.",
    category: "Pentest Tooling",
    stack: ["Python", "SQLMap", "Subfinder", "httpx", "Katana"],
    highlights: [
      "Two SQLMap modes: parameter-specific and full-endpoint sweep.",
      "Batch processing tuned for >200 URLs.",
      "Parameter-name deduplication to cut redundant tests.",
    ],
    repo: "https://github.com/BouaradaHoussem/SQLi-Testing-Tool",
  },
  {
    slug: "aws-cloud-pentest-lab",
    title: "AWS Cloud Pentest Lab",
    tagline:
      "Full report on a deliberately misconfigured AWS environment — three exploit chains, three fixes.",
    description:
      "A reproducible cloud pentest writeup covering a public S3 leak, an AdministratorAccess IAM misuse and an IMDSv1 → SSRF credential-theft chain. Each finding ships with CVSS scoring and Terraform remediation.",
    category: "Cloud Security",
    stack: ["AWS", "S3", "IAM", "EC2", "Terraform", "PACU", "Burp Suite"],
    highlights: [
      "Three end-to-end attack chains documented with CLI evidence.",
      "Terraform + JSON remediation for every finding.",
      "Mapped to MITRE ATT&CK techniques.",
    ],
    repo: "https://github.com/BouaradaHoussem/AWS-Cloud-Pentest-Lab",
  },
  {
    slug: "my-vuln-web-lab",
    title: "My-Vuln-Web-Lab",
    tagline:
      "A deliberately vulnerable Laravel app I use for training and demos.",
    description:
      "A small Laravel/Blade app intentionally seeded with web vulnerabilities. I use it as a sandbox for talks and to validate detection rules in my other tools.",
    category: "Lab",
    stack: ["Laravel", "PHP", "Blade", "MySQL", "JavaScript", "Vite"],
    highlights: [
      "Curated, well-scoped vulnerabilities — no noise.",
      "Used as a target for XBO3 and the SQLi tool.",
    ],
    repo: "https://github.com/BouaradaHoussem/My-Vuln-Web-Lab",
  },
];

export const projectCategories: ProjectCategory[] = [
  "AI Security",
  "Pentest Tooling",
  "Cloud Security",
  "Lab",
  "Web",
];
