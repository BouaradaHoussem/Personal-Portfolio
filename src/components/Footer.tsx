import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <p className="font-mono text-xs text-slate-500">
          © {year} {profile.name}. Designed & built with Next.js + Tailwind.
        </p>

        <div className="flex items-center gap-3 text-slate-400">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="rounded-md border border-slate-800/70 bg-slate-900/40 p-2 transition-colors hover:border-slate-600 hover:text-slate-100"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-md border border-slate-800/70 bg-slate-900/40 p-2 transition-colors hover:border-slate-600 hover:text-slate-100"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-md border border-slate-800/70 bg-slate-900/40 p-2 transition-colors hover:border-slate-600 hover:text-slate-100"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
