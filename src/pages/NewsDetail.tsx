import { useState, useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, Tag, Share2, Check } from "lucide-react";
import { fetchNewsBySlug } from "../services/newsService";
import type { NewsItem } from "../data/mockData";

export default function NewsDetail() {
  const { slug } = useParams();
  const [n, setN] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shared, setShared] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (!slug) return;
    fetchNewsBySlug(slug).then(({ data, error }) => {
      if (error) setError(error);
      else setN(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="py-20 text-center text-slate-500">Loading…</div>;
  if (error) return <div className="py-20 text-center text-red-500">{error}</div>;
  if (!n) return <Navigate to="/news" replace />;

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch { /* clipboard unavailable */ }
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B1F33] pt-[104px] md:pt-[128px]">
        <img src={n.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33] via-[#0B1F33]/85 to-[#0B1F33]/40" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <Link to="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-[#C9A45C]"><ArrowLeft className="h-4 w-4" /> Back to News</Link>
          <span className="mt-5 inline-block rounded-md bg-[#C9A45C] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0B1F33]">{n.category}</span>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">{n.title}</h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-white/70">
            <span className="flex items-center gap-1.5"><User className="h-4 w-4 text-[#C9A45C]" /> {n.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#C9A45C]" /> {n.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#C9A45C]" /> {n.readTime}</span>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <article className="lg:col-span-2">
            <img src={n.image} alt={n.title} className="h-[360px] w-full rounded-2xl object-cover" />
            <p className="mt-6 rounded-xl border-l-4 border-[#C9A45C] bg-[#F5F7FA] p-5 font-display text-lg font-semibold leading-relaxed text-[#0B1F33]">{n.excerpt}</p>
            <div className="mt-6 space-y-5 leading-relaxed text-slate-600">
              {n.content.map((para, i) => <p key={i}>{para}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {n.tags.map((t) => (
                <span key={t} className="flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3 py-1.5 text-xs font-semibold text-slate-600"><Tag className="h-3 w-3 text-[#C9A45C]" /> {t}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-[#F5F7FA] p-5">
              <p className="text-sm font-semibold text-[#0B1F33]">Share this article</p>
              <button onClick={share} className={`flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition-colors ${shared ? "bg-emerald-600 text-white" : "bg-[#0B1F33] text-white hover:bg-[#132E4A]"}`}>
                {shared ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />} {shared ? "Link Copied!" : "Copy Link"}
              </button>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-2xl bg-[#0B1F33] p-6 text-white">
              <h3 className="font-display text-lg font-extrabold">Stay Updated</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">Get company news and project milestones delivered to your inbox.</p>
              <form onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }} className="mt-4 space-y-3">
                <input type="email" required placeholder="Your email address" className="w-full rounded-md border border-white/20 bg-white/10 px-3 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#C9A45C]" />
                {subscribed ? <p className="text-sm font-semibold text-emerald-300">Thanks! You're subscribed.</p> : <button type="submit" className="w-full rounded-md bg-[#C9A45C] py-2.5 text-sm font-bold text-[#0B1F33] hover:bg-[#A98842] hover:text-white">Subscribe</button>}
              </form>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}