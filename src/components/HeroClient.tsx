"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { profile } from "@/data/siteContent";

export default function HeroClient() {
  return (
    <>
      <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="flex flex-col justify-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{profile.name}</p>
        <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          {profile.title}
        </h1>
        <h2 className="mt-3 text-2xl font-medium text-slate-300">{profile.role}</h2>
        <p className="mt-4 text-lg text-slate-400">{profile.tagline}</p>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">{profile.bio}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/resume" className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-105">CV İndir</Link>
          <Link href="/projects" className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:scale-105">Projeleri Gör</Link>
          <a href={profile.linkedin} target="_blank" className="rounded-full border border-white/10 bg-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:scale-105">LinkedIn</a>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65 }} className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-800/90 to-slate-950/90 p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.25),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.2),_transparent_25%)]" />
        <div className="relative">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4 font-mono text-sm leading-7 text-slate-300">
            <p className="text-cyan-300">const engineer = {'{'}</p>
            <p className="ml-4">name: &quot;Kübra Nisa&quot;,</p>
            <p className="ml-4">focus: [&quot;Frontend&quot;, &quot;AI&quot;, &quot;Product&quot;],</p>
            <p className="ml-4">stack: [&quot;Next.js&quot;, &quot;React&quot;, &quot;TypeScript&quot;],</p>
            <p className="text-cyan-300">{'}'}</p>
            <p className="mt-4 text-slate-400">{'// Building polished digital experiences'}</p>
          </div>
        </div>
      </motion.div>
    </>
  );
}
