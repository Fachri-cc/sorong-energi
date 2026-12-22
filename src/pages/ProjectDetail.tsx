import { useState, useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { MapPin, Zap, Calendar, Building2, Clock, ArrowLeft, ArrowRight, CheckCircle2, Maximize2 } from "lucide-react";
import { projects } from "../data/mockData";
import { fetchProjectBySlug } from "../services/projectService";
import type { Project } from "../data/mockData";
import { ProjectCard, SectionHeading, statusStyle } from "../components/Cards";
import Lightbox from "../components/Lightbox";
import type { GalleryItem } from "../data/mockData";

export default function ProjectDetail() {
  const { slug } = useParams();
  const [p, setP] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (!slug) return;
    fetchProjectBySlug(slug).then(({ data, error }) => {
      if (error) setError(error);
      else setP(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="py-20 text-center text-slate-500">Loading…</div>;
  if (error) return <div className="py-20 text-center text-red-500">{error}</div>;
  if (!p) return <Navigate to="/projects" replace />;

  const galleryAsItems: GalleryItem[] = p.gallery.map((g, i) => ({ id: `${p.id}-${i}`, title: `${p.title} — Photo ${i + 1}`, category: "Operations", image: g, location: p.location, date: p.year }));
  const related = projects.filter((x) => x.id !== p.id && (x.category === p.category || x.province === p.province)).slice(0, 3);
  const relatedFill = related.length < 3 ? [...related, ...projects.filter((x) => x.id !== p.id && !related.includes(x)).slice(0, 3 - related.length)] : related;

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B1F33] pt-[104px] md:pt-[128px]">
        <img src={p.image} alt={p.title} className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33] via-[#0B1F33]/85 to-[#0B1F33]/40" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-[#C9A45C]"><ArrowLeft className="h-4 w-4" /> Back to Projects</Link>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${statusStyle(p.status)}`}>{p.status}</span>
            <span className="rounded-full bg-[#C9A45C] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0B1F33]">{p.category}</span>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white md:text-5xl">{p.title}</h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/75">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#C9A45C]" /> {p.location}</span>
            <span className="flex items-center gap-1.5"><Zap className="h-4 w-4 text-[#C9A45C]" /> {p.capacity}</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#C9A45C]" /> {p.year}</span>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {/* MAIN */}
          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl">
              <img src={p.image} alt={p.title} className="h-[380px] w-full object-cover" />
              <button onClick={() => setLightbox(0)} className="absolute bottom-4 right-4 flex items-center gap-2 rounded-md bg-[#0B1F33]/85 px-3 py-2 text-xs font-bold text-white backdrop-blur hover:bg-[#C9A45C] hover:text-[#0B1F33]"><Maximize2 className="h-4 w-4" /> View Gallery</button>
            </div>

            {/* Gallery strip */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {p.gallery.map((g, i) => (
                <button key={i} onClick={() => setLightbox(i)} className="group relative h-24 overflow-hidden rounded-lg">
                  <img src={g} alt="" className="h-full w-full object-cover transition-transform group-hover:scale-110" />
                  <span className="absolute inset-0 bg-[#0B1F33]/0 transition-colors group-hover:bg-[#0B1F33]/30" />
                </button>
              ))}
            </div>

            <h2 className="mt-10 font-display text-2xl font-extrabold text-[#0B1F33]">Project Overview</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-slate-600">
              {p.overview.map((para, i) => <p key={i}>{para}</p>)}
            </div>

            <h2 className="mt-10 font-display text-2xl font-extrabold text-[#0B1F33]">Project Highlights</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.highlights.map((h) => (
                <div key={h} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" />
                  <span className="text-sm font-medium text-slate-700">{h}</span>
                </div>
              ))}
            </div>

            <h2 className="mt-10 font-display text-2xl font-extrabold text-[#0B1F33]">Technical Specifications</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-sm">
                <tbody>
                  {p.specs.map((s, i) => (
                    <tr key={s.label} className={i % 2 === 0 ? "bg-[#F5F7FA]" : "bg-white"}>
                      <td className="w-2/5 px-5 py-3.5 font-semibold text-[#0B1F33]">{s.label}</td>
                      <td className="px-5 py-3.5 text-slate-600">{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-6">
            <div className="rounded-2xl bg-[#0B1F33] p-6 text-white">
              <h3 className="font-display text-lg font-extrabold">Project Facts</h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3"><Zap className="h-5 w-5 shrink-0 text-[#C9A45C]" /><span><span className="block text-white/50 text-xs uppercase tracking-wide">Capacity</span><span className="font-bold">{p.capacity}</span></span></li>
                <li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-[#C9A45C]" /><span><span className="block text-white/50 text-xs uppercase tracking-wide">Location</span><span className="font-bold">{p.location}</span></span></li>
                <li className="flex gap-3"><Calendar className="h-5 w-5 shrink-0 text-[#C9A45C]" /><span><span className="block text-white/50 text-xs uppercase tracking-wide">Year</span><span className="font-bold">{p.year}</span></span></li>
                <li className="flex gap-3"><Clock className="h-5 w-5 shrink-0 text-[#C9A45C]" /><span><span className="block text-white/50 text-xs uppercase tracking-wide">Duration</span><span className="font-bold">{p.duration}</span></span></li>
                <li className="flex gap-3"><Building2 className="h-5 w-5 shrink-0 text-[#C9A45C]" /><span><span className="block text-white/50 text-xs uppercase tracking-wide">Client / Offtaker</span><span className="font-bold">{p.client}</span></span></li>
              </ul>
              <Link to="/contact" className="mt-6 flex items-center justify-center gap-2 rounded-md bg-[#C9A45C] py-3 text-sm font-bold text-[#0B1F33] hover:bg-[#A98842] hover:text-white">Enquire About This Project <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6">
              <h3 className="font-display text-base font-bold text-[#0B1F33]">Need more information?</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Our project development team can provide detailed technical and commercial information on request.</p>
              <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0B1F33] hover:text-[#A98842]">Contact the Team <ArrowRight className="h-4 w-4 text-[#C9A45C]" /></Link>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Keep Exploring" title="Related Projects" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedFill.map((r) => <ProjectCard key={r.id} p={r} />)}
          </div>
        </div>
      </section>

      <Lightbox items={galleryAsItems} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
    </div>
  );
}
