import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { blogPosts } from "@/data/siteContent";

export default function BlogPage() {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <SectionHeading eyebrow="Blog" title="Yazılım ve ürün düşüncesi" description="Güncel deneyimlerim ve öğrendiklerimi paylaştığım kısa yazılar." />
      <div className="grid gap-6 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article key={post.slug} className="rounded-[24px] border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-cyan-300">{post.category}</p>
            <h3 className="mt-3 text-xl font-semibold text-white">{post.title}</h3>
            <p className="mt-3 text-slate-400 leading-8">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="mt-4 inline-flex text-sm text-cyan-300">Devamını oku →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
