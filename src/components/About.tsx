import { profile } from "@/data/profile";
import { SectionHeader } from "./SectionHeader";
import { FadeIn } from "./FadeIn";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="About"
          title="Securing what's shipped — and what's coming next."
          description="A short version. The longer one is below."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <FadeIn>
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <dl className="grid grid-cols-2 gap-4">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="surface surface-hover rounded-xl p-5"
                >
                  <dt className="text-xs uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-display text-3xl font-semibold text-slate-50">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="surface mt-4 rounded-xl p-5">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                Languages
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Arabic · French · English
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Comfortable working in international, English-first teams.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
