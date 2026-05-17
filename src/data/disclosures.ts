export type Severity = "Low" | "Medium" | "High" | "Critical";

export type Disclosure = {
  program: string;
  title: string;
  category: string;
  severity: Severity;
  date: string;
  summary: string;
  status: "Resolved" | "Triaged" | "Disclosed";
  image?: string;
};

export const disclosures: Disclosure[] = [
  {
    program: "Tide",
    title: "Application-Wide Cross-Site Request Forgery (CSRF)",
    category: "CSRF",
    severity: "High",
    date: "2025-03-15",
    status: "Resolved",
    summary:
      "A cross-subdomain CSRF on *.tide.co let an attacker change a victim's password and email, or delete their account, leading to full account takeover.",
    image: "/images/CSRF.jpeg",
  },
  {
    program: "BitMEX",
    title: "User Enumeration via userMute API Endpoint",
    category: "Information Disclosure",
    severity: "Medium",
    date: "2025-02-05",
    status: "Resolved",
    summary:
      "The public chat's mute feature leaked usernames and email addresses through predictable default-naming behavior, enabling targeted user enumeration.",
    image: "/images/userenum.jpeg",
  },
  {
    program: "BitMEX",
    title: "Application-Layer DoS via Referral Cookie Poisoning",
    category: "Denial of Service",
    severity: "Medium",
    date: "2025-02-05",
    status: "Resolved",
    summary:
      "Poisoning the referral cookie forced repeated 500 errors on the registration flow, blocking legitimate sign-ups.",
  },
];
