import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/siteContent";

export default function AboutPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Hakkımda" title="Yazılım mühendisliğiyle şekillenen bir yolculuk" description="Kullanıcı deneyimi, temiz mimari ve yapay zeka odaklı düşünce yapısıyla projeler geliştiriyorum." />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 text-slate-400 leading-8">
          <p>{profile.bio}</p>
          <p>Frontend ve full-stack projelerde modern arayüzler üretirken, aynı zamanda veri odaklı düşünme ve ürün yaklaşımını da önemsiyorum.</p>
          <p>Üniversite hayatım boyunca algoritma, yazılım mimarisi, veri yapıları ve AI alanına odaklandım. Bu alanları projelerimde gerçek insan ihtiyaçlarıyla birleştirmeyi seviyorum.</p>
        </div>
        <div className="grid gap-4 rounded-[24px] border border-white/10 bg-white/5 p-5">
          {[
            ["Yapılan Proje", "8+"],
            ["Kullanılan Teknoloji", "12+"],
            ["GitHub Repo", "20+"],
            ["Öğrenilen Teknoloji", "6+"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
