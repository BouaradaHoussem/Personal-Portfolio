"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Github, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  projects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { SectionHeader } from "./SectionHeader";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");

  const filters = useMemo<Filter[]>(() => {
    const used = new Set<ProjectCategory>(projects.map((p) => p.category));
    return ["All", ...projectCategories.filter((c) => used.has(c))];
  }, []);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Projects"
            title="Tools I've shipped & reports I've published."
            description="From AI pentest agents to misconfigured-AWS writeups — code, not slides."
          />

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                  filter === f
                    ? "border-accent-cyan/50 bg-accent-cyan/10 text-accent-cyan"
                    : "border-slate-700/70 bg-slate-900/40 text-slate-400 hover:border-slate-500 hover:text-slate-200"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.ul
          layout
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <article className="surface surface-hover group flex h-full flex-col rounded-2xl p-6">
                  <header className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-accent-cyan/80">
                        {project.category}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-slate-100">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {project.tagline}
                      </p>
                    </div>
                    {project.featured ? (
                      <span
                        className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-200"
                        title="Featured project"
                      >
                        <Star className="h-3 w-3" />
                        Featured
                      </span>
                    ) : null}
                  </header>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-accent-cyan" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>

                  <footer className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/70 pt-4">
                    {project.repo ? (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-accent-cyan"
                      >
                        <Github className="h-4 w-4" />
                        Source
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    ) : null}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-accent-cyan"
                      >
                        Live demo
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    ) : null}
                    {project.article ? (
                      <a
                        href={project.article}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-accent-cyan"
                      >
                        Article
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    ) : null}
                  </footer>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
