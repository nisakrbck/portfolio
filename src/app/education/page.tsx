import { SectionHeading } from "@/components/SectionHeading";
import { education } from "@/data/siteContent";

export default function EducationPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Eğitim" title="Temel disiplinler ve sürekli öğrenme" description="Akademik altyapım ve kendimi geliştirdiğim eğitim deneyimleri burada yer alıyor." />
      <div className="space-y-5">
        {education.map((item) => (
          <article key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-cyan-300">{item.institution}</p>
              </div>
              <p className="text-sm text-slate-500">{item.period}</p>
            </div>
            <p className="mt-4 text-slate-400 leading-8">{item.details}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
