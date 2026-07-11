import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/siteContent";

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) notFound();

  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <Link href="/projects" className="text-sm text-cyan-300">← Projeler</Link>
      <div className="mt-6 overflow-hidden rounded-[24px] border border-white/10 bg-white/5">
        <div className="h-56 bg-gradient-to-br from-cyan-500/20 to-violet-500/20" />
        <div className="p-6">
          <h1 className="text-3xl font-semibold text-white">{project.title}</h1>
          <p className="mt-3 text-slate-400 leading-8">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tool) => (
              <span key={tool} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">{tool}</span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={project.demo} className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">Live Demo</a>
            <a href={project.github} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">GitHub</a>
          </div>
        </div>
      </div>
    </div>
  );
}
