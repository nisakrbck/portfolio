import { Mail, Phone, Linkedin, Github } from "lucide-react";
import { profile } from "@/data/siteContent";

export default function ContactPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">İletişim</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Bana ulaşmak için hazırız</h2>
          <p className="mt-4 text-slate-400 leading-8">Projeler, fikir alışverişi veya iş birliği için iletişime geçebilirsin.</p>
          <div className="mt-6 space-y-3 text-slate-300">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"><Mail size={18} /> {profile.email}</a>
            <a href={`tel:${profile.phone}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"><Phone size={18} /> {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"><Linkedin size={18} /> LinkedIn</a>
            <a href={profile.github} target="_blank" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"><Github size={18} /> GitHub</a>
          </div>
        </div>
        <form className="rounded-[24px] border border-white/10 bg-white/5 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="rounded-full border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-200 outline-none" placeholder="İsim" />
            <input className="rounded-full border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-200 outline-none" placeholder="E-posta" />
          </div>
          <textarea className="mt-4 min-h-36 w-full rounded-[20px] border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-200 outline-none" placeholder="Mesajın" />
          <button className="mt-4 rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950">Gönder</button>
        </form>
      </div>
    </div>
  );
}
