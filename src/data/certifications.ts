export type Certification = {
  name: string;
  fullName: string;
  issuer: string;
  date: string;
  credentialId?: string;
  description: string;
  image: string;
  verifyUrl?: string;
};

export const certifications: Certification[] = [
  {
    name: "eWPTX",
    fullName: "Web Application Penetration Tester eXtreme",
    issuer: "INE Security",
    date: "Jan 2026",
    credentialId: "172570023",
    description:
      "Advanced web application pentesting — chained exploitation, modern framework abuse, and bypass techniques.",
    image: "/images/eWPTX.jpeg",
  },
  {
    name: "CAPen",
    fullName: "Certified AppSec Pentester",
    issuer: "The SecOps Group",
    date: "Apr 2025",
    credentialId: "9845956",
    description:
      "Hands-on application security pentesting covering the OWASP Top 10 and beyond.",
    image: "/images/CAPen.jpeg",
  },
];
