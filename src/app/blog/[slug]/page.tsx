import { notFound } from "next/navigation";
import { blogPosts } from "@/data/siteContent";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((item) => item.slug === params.slug);

  if (!post) notFound();

  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/30 backdrop-blur-2xl lg:p-10">
      <p className="text-sm text-cyan-300">{post.category}</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">{post.title}</h1>
      <p className="mt-3 text-slate-400">{post.date}</p>
      <p className="mt-6 text-slate-400 leading-9">{post.excerpt}</p>
    </div>
  );
}
