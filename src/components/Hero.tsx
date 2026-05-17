"use client";

import Image from "next/image";
import { ArrowDown, Github, Linkedin, MapPin, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/40 px-3 py-1 text-xs font-medium text-slate-300"
          >
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
          >
            {profile.name}
            <span className="block bg-gradient-to-r from-accent-cyan via-sky-300 to-accent-violet bg-clip-text text-transparent">
              {profile.role}.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-slate-500" />
              {profile.location}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-700 sm:inline-block" />
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 link-underline hover:text-slate-100"
            >
              <Mail className="h-4 w-4 text-slate-500" />
              {profile.email}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md border border-accent-cyan/40 bg-accent-cyan/10 px-4 py-2.5 text-sm font-medium text-accent-cyan transition-colors hover:bg-accent-cyan/20"
            >
              View my work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-700/70 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-700/70 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent-cyan/30 via-transparent to-accent-violet/30 opacity-60 blur-md" />
            <div className="surface relative overflow-hidden rounded-2xl">
              <div className="flex items-center gap-1.5 border-b border-slate-800/70 bg-slate-900/40 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-3 font-mono text-xs text-slate-500">
                  ~/houssem — zsh
                </span>
              </div>

              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/HOUSSEM.jpeg"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 360px, 80vw"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/80 via-base/0 to-transparent" />
              </div>

              <div className="space-y-1 px-4 pb-4 pt-3 font-mono text-[13px] leading-relaxed">
                <p className="text-slate-500">
                  <span className="text-accent-cyan">$</span> whoami
                </p>
                <p className="text-slate-200">offensive-security engineer</p>
                <p className="text-slate-500">
                  <span className="text-accent-cyan">$</span> cat focus.txt
                </p>
                <p className="text-slate-300">
                  web pentesting · bug bounty
                  <br />
                  AI-assisted security tooling
                  <br />
                  DevSecOps &amp; cloud hardening
                </p>
                <p className="text-slate-500">
                  <span className="text-accent-cyan">$</span>
                  <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-accent-cyan animate-blink" />
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute inset-x-0 bottom-6 mx-auto hidden h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/40 text-slate-400 transition-colors hover:text-slate-100 md:flex"
      >
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}
