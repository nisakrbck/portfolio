import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/siteContent";

export default function ProjectsPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Projeler" title="Ürün odaklı ve etkili projeler" description="Her proje, kullanıcı deneyimi ve teknik kaliteyi birlikte düşünerek hazırlandı." />
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <article key={project.slug} className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5">
            <div className="h-36 bg-gradient-to-br from-cyan-500/20 to-violet-500/20" />
            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">{project.category}</span>
              </div>
              <p className="mt-4 text-slate-400 leading-8">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tool) => (
                  <span key={tool} className="rounded-full border border-white/10 px-3 py-1 text-sm text-slate-300">{tool}</span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/projects/${project.slug}`} className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950">Detay</Link>
                <a href={project.demo} className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300">Demo</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
