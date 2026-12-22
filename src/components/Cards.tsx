import { Link } from "react-router-dom";
import { MapPin, Zap, ArrowRight, Calendar, Clock } from "lucide-react";
import type { Project, NewsItem } from "../data/mockData";

export function statusStyle(s: string) {
  if (s === "Operational") return "bg-emerald-500/95 text-white";
  if (s === "Under Construction") return "bg-amber-500/95 text-white";
  return "bg-sky-500/95 text-white";
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link to={`/projects/${p.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden">
        <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/70 via-transparent to-transparent" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${statusStyle(p.status)}`}>{p.status}</span>
        <span className="absolute bottom-4 left-4 rounded-md bg-[#C9A45C] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#0B1F33]">{p.category}</span>
        <span className="absolute bottom-4 right-4 flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-xs font-bold text-[#0B1F33]"><Zap className="h-3.5 w-3.5 text-[#C9A45C]" fill="#C9A45C" /> {p.capacity}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold text-[#0B1F33] group-hover:text-[#A98842]">{p.title}</h3>
        <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500"><MapPin className="h-3.5 w-3.5 text-[#C9A45C]" /> {p.location}</p>
        <p className="line-clamp-2 mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
        <span className="mt-4 flex items-center gap-2 text-sm font-bold text-[#0B1F33]">View Project <ArrowRight className="h-4 w-4 text-[#C9A45C] transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

export function NewsCard({ n }: { n: NewsItem }) {
  return (
    <Link to={`/news/${n.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-48 overflow-hidden">
        <img src={n.image} alt={n.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-md bg-[#0B1F33] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#C9A45C]">{n.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
          <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-[#C9A45C]" /> {n.date}</span>
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-[#C9A45C]" /> {n.readTime}</span>
        </div>
        <h3 className="line-clamp-2 mt-3 font-display text-base font-bold leading-snug text-[#0B1F33] group-hover:text-[#A98842]">{n.title}</h3>
        <p className="line-clamp-2 mt-2 flex-1 text-sm leading-relaxed text-slate-600">{n.excerpt}</p>
        <span className="mt-4 flex items-center gap-2 text-sm font-bold text-[#0B1F33]">Read More <ArrowRight className="h-4 w-4 text-[#C9A45C] transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center", light = false }: { eyebrow: string; title: string; subtitle?: string; align?: "center" | "left"; light?: boolean }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
        <span className="h-px w-8 bg-[#C9A45C]" /> {eyebrow} {align === "center" && <span className="h-px w-8 bg-[#C9A45C]" />}
      </span>
      <h2 className={`mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl ${light ? "text-white" : "text-[#0B1F33]"}`}>{title}</h2>
      {subtitle && <p className={`mt-4 leading-relaxed ${light ? "text-white/65" : "text-slate-600"}`}>{subtitle}</p>}
    </div>
  );
}
