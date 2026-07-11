import { SectionHeading } from "@/components/SectionHeading";
import { certificates } from "@/data/siteContent";

export default function CertificatesPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Sertifikalar" title="Öğrenme yolculuğumun önemli durakları" description="Kendimi sürekli geliştiren bir mühendis olarak, farklı platformlarda eğitimlere katıldım." />
      <div className="grid gap-6 md:grid-cols-2">
        {certificates.map((certificate) => (
          <article key={certificate.title} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">{certificate.title}</h3>
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">{certificate.year}</span>
            </div>
            <p className="mt-3 text-cyan-300">{certificate.platform}</p>
            <p className="mt-4 text-slate-400 leading-8">{certificate.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
