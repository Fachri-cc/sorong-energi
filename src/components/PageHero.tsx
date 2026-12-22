import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface Props {
  title: string;
  subtitle?: string;
  image: string;
  crumbs: { label: string; to?: string }[];
}

export default function PageHero({ title, subtitle, image, crumbs }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#0B1F33] pt-[104px] md:pt-[128px]">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33] via-[#0B1F33]/85 to-[#0B1F33]/40" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#C9A45C] via-[#E8D5A8] to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-white/60">
          <Link to="/" className="flex items-center gap-1 hover:text-[#C9A45C]"><Home className="h-3.5 w-3.5" /> Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-[#C9A45C]" />
              {c.to ? <Link to={c.to} className="hover:text-[#C9A45C]">{c.label}</Link> : <span className="text-white">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white md:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{subtitle}</p>}
        <div className="mt-6 h-1 w-24 rounded-full bg-[#C9A45C]" />
      </div>
    </section>
  );
}
