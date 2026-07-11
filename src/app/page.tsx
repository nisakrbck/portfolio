import HeroClient from "@/components/HeroClient";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-8 overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/40 backdrop-blur-2xl lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
        <HeroClient />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { title: "Yapay Zeka", body: "AI odaklı deneyimler ve veri temelli düşünme yaklaşımı" },
          { title: "Modern Web", body: "Next.js, React ve Tailwind ile yüksek kalite arayüzler" },
          { title: "Profesyonellik", body: "Temiz mimari, dokümantasyon ve ekip içi iş birliği" },
        ].map((item) => (
          <article key={item.title} className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 p-2 text-cyan-300"><Sparkles size={18} /></div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">{item.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
