export const profile = {
  name: "Houssem Bouarada",
  role: "Offensive Security Engineer",
  shortRole: "Pentester · DevSecOps · AI Security",
  tagline:
    "Network & Telecommunication engineering student focused on breaking, hardening, and automating modern web and cloud systems.",
  location: "Hammamet, Tunisia",
  availability: "Open to internships across Europe & remote",
  email: "houssem.bouarada@insat.ucar.tn",
  phone: "+216 94 290 604",
  social: {
    github: "https://github.com/BouaradaHoussem",
    linkedin: "https://linkedin.com/in/houssem-bouarada-685a5728a",
    hackerone: "https://hackerone.com/houssem_bouarada",
  },
  resumeUrl: "/Houssem_Bouarada.pdf",
  about: [
    "I'm a final-year Network & Telecommunication Engineering student at INSAT (Tunis), specializing in offensive security. My day-to-day is a mix of web application pentesting, reconnaissance automation, and building AI-assisted security tooling.",
    "I've interned at EY on a Python reconnaissance pipeline, at Pwn & Patch building an AI pentest agent on top of FastAPI, React and Neo4j, and at Sopra HR Software building h-ploit, a multi-agent pentesting framework. On the side I hunt bugs on HackerOne — three valid disclosures so far on Tide and BitMEX.",
    "I'm certified eWPTX (INE Security) and CAPen (SecOps Group), and I'm currently sharpening my DevSecOps and cloud-security chops on AWS and Kubernetes.",
  ],
  stats: [
    { label: "Internships", value: "3" },
    { label: "Public CVE-class disclosures", value: "3" },
    { label: "Pentest certifications", value: "2" },
    { label: "Open-source security tools", value: "7+" },
  ],
};

export type Profile = typeof profile;
