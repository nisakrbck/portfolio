"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const suggestions = [
  "Hakkında bilgi ver",
  "Hangi teknolojileri biliyor?",
  "Projelerini göster",
  "Deneyimlerini anlat",
  "İletişim",
];

const answers: Record<string, string> = {
  "Hakkında bilgi ver": "Ben bir bilgisayar mühendisiyim. Full-stack geliştirme, modern web teknolojileri ve yapay zeka alanlarında çalışıyorum. Kullanıcı odaklı ve teknik olarak güçlü ürünler üretmeye odaklanıyorum.",
  "Hangi teknolojileri biliyor?": "React, Next.js, TypeScript, Tailwind CSS, Node.js, Python, Java, Spring, SQL ve AI alanında çalışan araçlarla deneyimliyim.",
  "Projelerini göster": "Şu anda kişisel portfolyo, AI asistan ve wishlist benzeri deneyim odaklı projeler üzerinde çalışıyorum.",
  "Deneyimlerini anlat": "Anssoft'ta frontend ve dokümantasyon süreçlerinde, farklı ekiplerde de remote iş birliği ve test süreçlerinde deneyim kazandım.",
  "İletişim": "E-posta: nisakarabacak112@gmail.com | Telefon: +90 531 333 09 40",
};

export default function AssistantPage() {
  const [messages, setMessages] = useState([{ sender: "bot", text: "Merhaba! Ben sana portfolyo hakkında hızlı cevaplar veren bir asistanım. Bir öneri seç veya kendi sorunu sor." }]);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const nextMessages = [...messages, { sender: "user", text }];
    setMessages(nextMessages);
    setInput("");

    setTimeout(() => {
      setMessages([
        ...nextMessages,
        {
          sender: "bot",
          text: answers[text] || "Bu konuda sana daha fazla bilgi sunabilirim. Hakkımda, projelerim, yeteneklerim veya iletişim bilgileri hakkında sorular sorabilirsin.",
        },
      ]);
    }, 500);
  };

  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <div className="mb-6 rounded-[24px] border border-white/10 bg-slate-950/70 p-4">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">AI Asistan</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">ChatGPT benzeri bir deneyim</h2>
      </div>
      <div className="space-y-3 rounded-[24px] border border-white/10 bg-white/5 p-4">
        {messages.map((message, index) => (
          <div key={index} className={`rounded-2xl p-4 ${message.sender === "bot" ? "bg-slate-950/70 text-slate-300" : "ml-auto max-w-[80%] bg-cyan-500/20 text-cyan-100"}`}>
            {message.text}
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button key={suggestion} onClick={() => sendMessage(suggestion)} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200">{suggestion}</button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="mt-4 flex gap-2"
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 rounded-full border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-200 outline-none" placeholder="Bir soru sor..." />
        <button type="submit" className="rounded-full bg-cyan-500 p-3 text-slate-950"><Send size={18} /></button>
      </form>
    </div>
  );
}
