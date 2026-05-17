import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeader } from "./SectionHeader";
import { FadeIn } from "./FadeIn";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeader
          align="center"
          eyebrow="Contact"
          title="Let's talk."
          description="I'm currently looking for cybersecurity internships across Europe. If you have an opening — or just want to chat about pentesting or AI-security — reach out."
        />

        <FadeIn>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href={`mailto:${profile.email}`}
              className="surface surface-hover flex items-center gap-4 rounded-xl p-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-accent-cyan">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Email
                </p>
                <p className="text-sm text-slate-200">{profile.email}</p>
              </div>
            </a>

            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="surface surface-hover flex items-center gap-4 rounded-xl p-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-accent-cyan">
                <Linkedin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  LinkedIn
                </p>
                <p className="text-sm text-slate-200">/in/houssem-bouarada</p>
              </div>
            </a>

            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="surface surface-hover flex items-center gap-4 rounded-xl p-5"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-accent-cyan">
                <Github className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  GitHub
                </p>
                <p className="text-sm text-slate-200">@BouaradaHoussem</p>
              </div>
            </a>

            <div className="surface flex items-center gap-4 rounded-xl p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-accent-cyan">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-500">
                  Based in
                </p>
                <p className="text-sm text-slate-200">{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 text-center">
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(
                "Opportunity for Houssem"
              )}`}
              className="inline-flex items-center gap-2 rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-5 py-3 text-sm font-medium text-accent-cyan transition-colors hover:bg-accent-cyan/20"
            >
              <Mail className="h-4 w-4" />
              Send me an email
            </a>
            <p className="text-xs text-slate-500">
              I reply within 24h on working days.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
