"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/about", label: "Hakkımda" },
  { href: "/experience", label: "Deneyimler" },
  { href: "/education", label: "Eğitim" },
  { href: "/skills", label: "Yetenekler" },
  { href: "/certificates", label: "Sertifikalar" },
  { href: "/projects", label: "Projeler" },
  { href: "/technologies", label: "Teknolojiler" },
  { href: "/blog", label: "Blog" },
  { href: "/assistant", label: "AI Asistan" },
  { href: "/resume", label: "CV" },
  { href: "/contact", label: "İletişim" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),_transparent_25%),radial-gradient(circle_at_top_right,_rgba(139,92,246,0.18),_transparent_20%),#030711] text-slate-100">
      <div className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="text-lg font-semibold tracking-[0.2em] text-cyan-300">
            NS
          </Link>
          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDark((v) => !v)}
              className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-200 transition hover:scale-105"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-200 lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
        {mobileOpen && (
          <div className="border-t border-white/10 bg-slate-950/90 px-4 py-4 lg:hidden">
            <div className="flex flex-wrap gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-16 pt-24 sm:px-6 lg:px-8"
      >
        {children}
      </motion.main>
    </div>
  );
}
