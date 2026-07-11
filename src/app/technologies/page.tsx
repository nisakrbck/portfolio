import { SectionHeading } from "@/components/SectionHeading";
import { technologies } from "@/data/siteContent";

export default function TechnologiesPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Teknolojiler" title="Çalıştığım teknoloji yelpazesi" description="Geliştirme, veri ve dağıtım süreçlerinde sıkça kullandığım araçlar ve teknolojiler." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {technologies.map((tech) => (
          <div key={tech} className="rounded-[20px] border border-white/10 bg-white/5 p-4 text-center text-slate-300 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:text-cyan-200">
            {tech}
          </div>
        ))}
      </div>
    </div>
  );
}
