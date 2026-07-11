import { SectionHeading } from "@/components/SectionHeading";
import { experiences } from "@/data/siteContent";

export default function ExperiencePage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Deneyimler" title="Karmaşık problemleri sade çözümlere dönüştürüyorum" description="Farklı ekiplerde çalışarak frontend, dokümantasyon, test süreçleri ve iş birliği deneyimi kazandım." />
      <div className="space-y-5">
        {experiences.map((item) => (
          <article key={item.company} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{item.company}</h3>
                <p className="text-cyan-300">{item.role}</p>
              </div>
              <p className="text-sm text-slate-500">{item.period}</p>
            </div>
            <p className="mt-4 text-slate-400 leading-8">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.highlights.map((highlight) => (
                <span key={highlight} className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">{highlight}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
