import { useMemo, useState, useEffect } from "react";
import { LayoutGrid, HardHat, Building2, Users, Zap, Maximize2 } from "lucide-react";
import PageHero from "../components/PageHero";
import Lightbox from "../components/Lightbox";
import { fetchGallery } from "../services/galleryService";
import type { GalleryItem } from "../data/mockData";

const cats = ["All", "Operations", "Construction", "Corporate", "Community"] as const;
const catIcons: Record<string, typeof Zap> = { All: LayoutGrid, Operations: Zap, Construction: HardHat, Corporate: Building2, Community: Users };

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cat, setCat] = useState<string>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    fetchGallery().then(({ data, error }) => {
      if (error) setError(error);
      else setItems(data ?? []);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => cat === "All" ? items : items.filter((g) => g.category === cat), [cat, items]);

  if (loading) return <div className="py-20 text-center text-slate-500">Loading…</div>;
  if (error) return <div className="py-20 text-center text-red-500">{error}</div>;

  return (
    <div>
      <PageHero
        title="Gallery"
        subtitle="A visual journey through our projects, people, and communities across Papua and West Papua."
        image="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Gallery" }]}
      />

      <section className="bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {cats.map((c) => {
                const Icon = catIcons[c];
                return (
                  <button key={c} onClick={() => setCat(c)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? "bg-[#0B1F33] text-white" : "bg-white text-slate-600 hover:bg-slate-200"}`}>
                    <Icon className="h-4 w-4 text-[#C9A45C]" /> {c}
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${cat === c ? "bg-[#C9A45C] text-[#0B1F33]" : "bg-[#F5F7FA] text-slate-500"}`}>
                      {c === "All" ? items.length : items.filter((g) => g.category === c).length}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-sm font-medium text-slate-500">Click any photo to view in full screen</p>
          </div>

          <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-4">
            {filtered.map((g, i) => (
              <button key={g.id} onClick={() => setLightbox(i)} className="group relative block w-full overflow-hidden rounded-xl text-left shadow-sm">
                <img src={g.image} alt={g.title} className="w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/85 via-[#0B1F33]/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="font-display text-sm font-bold text-white">{g.title}</p>
                  <p className="mt-0.5 text-xs text-white/70">{g.location} · {g.date}</p>
                </div>
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A45C] text-[#0B1F33] opacity-0 transition-opacity group-hover:opacity-100"><Maximize2 className="h-4 w-4" /></span>
                <span className="absolute left-3 top-3 rounded-md bg-[#0B1F33]/80 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#C9A45C] backdrop-blur">{g.category}</span>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <p className="font-display text-lg font-bold text-[#0B1F33]">No photos in this category yet</p>
            </div>
          )}
        </div>
      </section>

      <Lightbox items={filtered} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
    </div>
  );
}