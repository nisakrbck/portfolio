import { SectionHeading } from "@/components/SectionHeading";
import { skills } from "@/data/siteContent";

export default function SkillsPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Yetenekler" title="Teknik ve üretkenlik alanlarım" description="Frontend, backend, veri ve yapay zeka alanlarında farklı teknolojilerle çalışıyorum." />
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((skillGroup) => (
          <article key={skillGroup.category} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold text-white">{skillGroup.category}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillGroup.items.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200">{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
