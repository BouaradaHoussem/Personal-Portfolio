import { CheckCircle2 } from "lucide-react";
import { disclosures, type Severity } from "@/data/disclosures";
import { SectionHeader } from "./SectionHeader";
import { FadeIn } from "./FadeIn";
import { cn } from "@/lib/utils";

const severityStyles: Record<Severity, string> = {
  Low: "border-sky-400/30 bg-sky-400/10 text-sky-200",
  Medium: "border-amber-300/30 bg-amber-300/10 text-amber-200",
  High: "border-orange-400/30 bg-orange-400/10 text-orange-200",
  Critical: "border-rose-400/30 bg-rose-400/10 text-rose-200",
};

export function Disclosures() {
  return (
    <section id="disclosures" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Responsible Disclosure"
          title="Bug bounty findings."
          description="Public-program disclosures I've made through responsible-disclosure channels. Every finding here was triaged and resolved by the vendor."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {disclosures.map((d, i) => (
            <FadeIn key={`${d.program}-${d.title}`} delay={i * 0.05}>
              <article className="surface surface-hover flex h-full flex-col rounded-2xl p-6">
                <header className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    {d.program}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                      severityStyles[d.severity]
                    )}
                  >
                    {d.severity}
                  </span>
                </header>

                <h3 className="mt-3 font-display text-base font-semibold text-slate-100">
                  {d.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {d.summary}
                </p>

                <footer className="mt-auto pt-5">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5 text-emerald-300/90">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {d.status}
                    </span>
                    <time dateTime={d.date}>{d.date}</time>
                  </div>
                </footer>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
