import {
  Bug,
  Code2,
  Cloud,
  Network,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Offensive Security",
    icon: Bug,
    description: "Web & API pentesting — manual and tool-assisted.",
    items: [
      "SQL Injection",
      "XSS (Reflected / Stored / DOM)",
      "CSRF",
      "IDOR",
      "SSRF",
      "Authentication bypass",
      "User enumeration",
      "Application-layer DoS",
    ],
  },
  {
    title: "Tooling",
    icon: Terminal,
    description: "What I actually reach for during engagements.",
    items: [
      "Burp Suite",
      "SQLMap",
      "Nmap",
      "Wireshark",
      "Subfinder / httpx / dnsx",
      "Naabu / Katana",
      "Amass",
      "ffuf",
    ],
  },
  {
    title: "Programming",
    icon: Code2,
    description: "Languages I use to build tools and ship features.",
    items: [
      "Python",
      "Bash",
      "TypeScript / JavaScript",
      "Java / Java EE",
      "C / C++",
      "PHP",
      "HTML / CSS",
      "UML & threat modeling",
    ],
  },
  {
    title: "DevSecOps & Cloud",
    icon: Cloud,
    description: "Shipping security into the pipeline, not after it.",
    items: [
      "Docker",
      "Kubernetes (basics)",
      "GitLab CI / GitHub Actions",
      "AWS (S3, IAM, EC2, IMDS)",
      "Container security",
      "Secrets hygiene",
      "Infrastructure-as-Code review",
    ],
  },
  {
    title: "Networking",
    icon: Network,
    description: "The fundamentals every pentester should own.",
    items: [
      "TCP / IP stack",
      "Subnetting",
      "Routing & switching",
      "Packet Tracer",
      "Network traffic analysis",
      "Protocol abuse",
    ],
  },
  {
    title: "Frameworks & Standards",
    icon: ShieldCheck,
    description: "How I structure assessments and reports.",
    items: [
      "OWASP Top 10 / API Top 10",
      "PTES",
      "MITRE ATT&CK",
      "CVSS v3 scoring",
      "Responsible disclosure",
    ],
  },
];
