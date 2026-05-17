import Image from "next/image";
import { Award } from "lucide-react";
import { certifications } from "@/data/certifications";
import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

export function Certificates() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Certifications"
          title="Receipts."
          description="Hands-on certs — exam labs, no multiple choice."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((cert, i) => (
            <FadeIn key={cert.name} delay={i * 0.08}>
              <article className="surface surface-hover flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-gradient-to-br from-slate-900/80 via-slate-950/40 to-slate-900/80">
                  <Image
                    src={cert.image}
                    alt={`${cert.name} certificate`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-contain p-5"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-3 border-t border-slate-800/70 p-6">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-accent-cyan">
                      <Award className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-accent-cyan/80">
                      {cert.issuer}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-100">
                      {cert.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-400">
                      {cert.fullName}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {cert.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-xs text-slate-500">
                    <span>Issued · {cert.date}</span>
                    {cert.credentialId ? (
                      <span className="font-mono">
                        ID · {cert.credentialId}
                      </span>
                    ) : null}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
