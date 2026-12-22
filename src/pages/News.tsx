import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, Calendar, Clock } from "lucide-react";
import PageHero from "../components/PageHero";
import { NewsCard } from "../components/Cards";
import { fetchNews } from "../services/newsService";
import type { NewsItem } from "../data/mockData";

const cats = ["All", "Company News", "Projects", "Financial", "Operations", "CSR & Community"];

export default function News() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchNews().then(({ data, error }) => {
      if (error) setError(error);
      else setNewsItems(data ?? []);
      setLoading(false);
    });
  }, []);

  const featured = newsItems.find((n) => n.featured) || newsItems[0];

  const filtered = useMemo(() => {
    if (!featured) return [];
    const base = newsItems.filter((n) => n.id !== featured.id);
    return base.filter((n) => {
      if (cat !== "All" && n.category !== cat) return false;
      if (query && !`${n.title} ${n.excerpt}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [cat, query, newsItems, featured]);

  if (loading) return <div className="py-20 text-center text-slate-500">Loading…</div>;
  if (error) return <div className="py-20 text-center text-red-500">{error}</div>;

  return (
    <div>
      <PageHero
        title="News & Updates"
        subtitle="Company announcements, project milestones, and financial updates from PT. Sorong Energi Tbk."
        image="https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "News & Updates" }]}
      />

      <section className="bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featured && (
            <Link to={`/news/${featured.slug}`} className="group grid overflow-hidden rounded-2xl bg-[#0B1F33] shadow-xl lg:grid-cols-2">
              <div className="relative h-72 overflow-hidden lg:h-auto">
                <img src={featured.image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute left-5 top-5 rounded-md bg-[#C9A45C] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0B1F33]">Featured</span>
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C9A45C]">{featured.category}</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white md:text-3xl">{featured.title}</h2>
                <p className="line-clamp-3 mt-4 leading-relaxed text-white/65">{featured.excerpt}</p>
                <div className="mt-5 flex items-center gap-5 text-xs font-medium text-white/55">
                  <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#C9A45C]" /> {featured.date}</span>
                  <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-[#C9A45C]" /> {featured.readTime}</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#C9A45C]">Read Full Story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          )}

          <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? "bg-[#0B1F33] text-white" : "bg-white text-slate-600 hover:bg-slate-200"}`}>{c}</button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search news…" className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#C9A45C] sm:w-64" />
            </div>
          </div>

          <p className="mt-6 text-sm font-medium text-slate-500">Showing <span className="font-bold text-[#0B1F33]">{filtered.length}</span> articles</p>

          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((n) => <NewsCard key={n.id} n={n} />)}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <p className="font-display text-lg font-bold text-[#0B1F33]">No articles match your filters</p>
              <p className="mt-1 text-sm text-slate-500">Try a different category or search term.</p>
              <button onClick={() => { setCat("All"); setQuery(""); }} className="mt-5 rounded-md bg-[#0B1F33] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#132E4A]">Reset Filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}