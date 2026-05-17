import { skillGroups } from "@/data/skills";
import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Toolbox"
          title="Skills & tools I work with."
          description="Grouped the way I think about engagements — offense first, then the supporting stack."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <FadeIn key={group.title} delay={i * 0.04}>
                <article className="surface surface-hover h-full rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-accent-cyan">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-slate-100">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-400">
                    {group.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
