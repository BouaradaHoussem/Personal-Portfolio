import { ArrowUpRight, Briefcase, Github, MapPin } from "lucide-react";
import { experience } from "@/data/experience";
import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Experience"
          title="Where I've put the theory to work."
          description="Three internships and a pro-bono audit so far — all offensive-security focused, all shipped tooling or fixes still in use by the teams I worked with."
        />

        <ol className="relative mt-12 space-y-8 border-l border-slate-800/80 pl-6 sm:pl-10">
          {experience.map((item, i) => (
            <FadeIn key={item.company} delay={i * 0.06}>
              <li className="relative">
                <span className="absolute -left-[34px] top-1.5 inline-flex h-3 w-3 items-center justify-center sm:-left-[46px]">
                  <span className="absolute inline-flex h-3 w-3 rounded-full bg-accent-cyan/40 blur-[2px]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
                </span>

                <article className="surface surface-hover rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-accent-cyan/80">
                        {item.period}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-slate-100">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5" />
                          {item.company}
                        </span>
                        <span className="mx-2 text-slate-700">·</span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location} · {item.mode}
                        </span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-accent-cyan" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>

                  {item.repo ? (
                    <footer className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/70 pt-4">
                      <a
                        href={item.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-accent-cyan"
                      >
                        <Github className="h-4 w-4" />
                        Source
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    </footer>
                  ) : null}
                </article>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
