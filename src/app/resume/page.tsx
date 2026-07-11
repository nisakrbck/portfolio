import Link from "next/link";
import { profile } from "@/data/siteContent";

export default function ResumePage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">CV</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Web ortamında modern bir CV</h2>
        </div>
        <Link href="/" className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">PDF İndir</Link>
      </div>
      <div className="mt-8 rounded-[24px] border border-white/10 bg-white/5 p-6 text-slate-400 leading-8">
        <p><span className="text-white">İsim:</span> {profile.name}</p>
        <p><span className="text-white">Pozisyon:</span> {profile.role}</p>
        <p><span className="text-white">E-posta:</span> {profile.email}</p>
        <p><span className="text-white">Telefon:</span> {profile.phone}</p>
      </div>
    </div>
  );
}
