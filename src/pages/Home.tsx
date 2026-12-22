import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Sun, Wind, Droplets, Flame, BatteryCharging, Network, HardHat, ChevronLeft, ChevronRight, CheckCircle2, Award, Users, Leaf } from "lucide-react";
import { projects, newsItems, businessUnits, stats } from "../data/mockData";
import { ProjectCard, NewsCard, SectionHeading } from "../components/Cards";

const heroSlides = [
  { image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop", eyebrow: "Sorong Solar Park · 120 MWp", title: "Powering Indonesia's Future with Clean Energy", text: "From Papua to the nation, PT. Sorong Energi delivers reliable, sustainable electricity to power communities and industry." },
  { image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2000&auto=format&fit=crop", eyebrow: "Waigeo Wind Farm · 75 MW", title: "Harnessing the Winds of the Banda Sea", text: "Our coastal wind farms and hydro plants bring firm renewable power to island communities across eastern Indonesia." },
  { image: "https://images.unsplash.com/photo-1467533003447-e295ff1b0435?q=80&w=2000&auto=format&fit=crop", eyebrow: "Klassen River HPP · 88 MW", title: "Baseload Renewables for a Growing Nation", text: "With geothermal and hybrid projects in construction, we are building a 500 MW renewable portfolio by 2028." },
];

const bizIcons: Record<string, typeof Zap> = { Zap, Network, HardHat, BatteryCharging };
const catIcons: Record<string, typeof Sun> = { "Solar PV": Sun, Wind, Hydro: Droplets, Geothermal: Flame, Hybrid: BatteryCharging };

function useCounter(target: number, start: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start]);
  return v;
}

function StatItem({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const v = useCounter(value, active);
  return (
    <div className="text-center">
      <p className="font-display text-4xl font-extrabold text-white md:text-5xl">{v.toLocaleString()}{suffix}</p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">{label}</p>
    </div>
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const [projFilter, setProjFilter] = useState("All");
  const cats = ["All", "Solar PV", "Wind", "Hydro", "Geothermal", "Hybrid"];
  const filtered = projFilter === "All" ? projects.slice(0, 3) : projects.filter((p) => p.category === projFilter).slice(0, 3);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = document.getElementById("home-stats");
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const h = heroSlides[slide];

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B1F33] pt-[104px] md:pt-[128px]">
        <div className="relative h-[560px] md:h-[620px]">
          {heroSlides.map((s, i) => (
            <img key={i} src={s.image} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === slide ? "opacity-45" : "opacity-0"}`} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33] via-[#0B1F33]/70 to-[#0B1F33]/20" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1F33] to-transparent" />

          <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C9A45C]/50 bg-[#0B1F33]/60 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#C9A45C]">
              <Zap className="h-3.5 w-3.5" fill="#C9A45C" /> {h.eyebrow}
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl">{h.title}</h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">{h.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="flex items-center gap-2 rounded-md bg-[#C9A45C] px-6 py-3.5 text-sm font-bold text-[#0B1F33] transition-colors hover:bg-[#A98842] hover:text-white">Explore Our Projects <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/about" className="flex items-center gap-2 rounded-md border border-white/40 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]">About the Company</Link>
            </div>

            {/* Slide controls */}
            <div className="mt-10 flex items-center gap-3">
              <button onClick={() => setSlide((slide - 1 + heroSlides.length) % heroSlides.length)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white hover:border-[#C9A45C] hover:text-[#C9A45C]" aria-label="Previous slide"><ChevronLeft className="h-5 w-5" /></button>
              <button onClick={() => setSlide((slide + 1) % heroSlides.length)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white hover:border-[#C9A45C] hover:text-[#C9A45C]" aria-label="Next slide"><ChevronRight className="h-5 w-5" /></button>
              <div className="ml-2 flex gap-2">
                {heroSlides.map((_, i) => (
                  <button key={i} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`} className={`h-1.5 rounded-full transition-all ${i === slide ? "w-10 bg-[#C9A45C]" : "w-4 bg-white/30"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-100 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Award, t: "IDX Listed", s: "IDX: SORO" },
            { icon: Zap, t: "380 MW Operating", s: "9 projects portfolio" },
            { icon: Users, t: "1,200+ Employees", s: "Across Papua & Jakarta" },
            { icon: Leaf, t: "890 kt CO₂ Avoided", s: "Per year, every year" },
          ].map((b) => (
            <div key={b.t} className="flex items-center gap-3 px-4 py-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FA]"><b.icon className="h-5 w-5 text-[#C9A45C]" /></span>
              <span><span className="block font-display text-sm font-bold text-[#0B1F33]">{b.t}</span><span className="block text-xs text-slate-500">{b.s}</span></span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop" alt="Sorong Solar Park" className="h-[420px] w-full rounded-2xl object-cover" />
            <div className="absolute -bottom-6 -right-2 rounded-xl bg-[#0B1F33] p-5 shadow-2xl md:right-6">
              <p className="font-display text-3xl font-extrabold text-[#C9A45C]">10+</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Years of Energy<br />Excellence</p>
            </div>
            <div className="absolute -left-2 top-6 rounded-xl bg-[#C9A45C] px-4 py-3 shadow-lg md:left-6">
              <p className="font-display text-sm font-extrabold text-[#0B1F33]">Since 2015</p>
              <p className="text-[11px] font-semibold text-[#0B1F33]/70">Sorong, Southwest Papua</p>
            </div>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="About Us" title="Building Indonesia's Renewable Energy Future from Papua" subtitle="PT. Sorong Energi Tbk. is an Indonesian energy company headquartered in Sorong, Southwest Papua. We develop, build, and operate renewable power assets that bring reliable, affordable, and clean electricity to eastern Indonesia." />
            <ul className="mt-6 space-y-3">
              {["Utility-scale solar, wind, hydro & geothermal generation", "Long-term PPAs with PT PLN (Persero)", "Benefit-sharing with indigenous communities", "Listed on the Indonesia Stock Exchange (IDX: SORO)"].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" /> {t}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="flex items-center gap-2 rounded-md bg-[#0B1F33] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#132E4A]">Discover More <ArrowRight className="h-4 w-4 text-[#C9A45C]" /></Link>
              <Link to="/vision-mission" className="flex items-center gap-2 rounded-md border border-slate-300 px-6 py-3 text-sm font-bold text-[#0B1F33] transition-colors hover:border-[#C9A45C]">Vision & Mission</Link>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS */}
      <section className="bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Business" title="Four Business Lines, One Energy Mission" subtitle="From generation to storage, we cover the full value chain of renewable energy in eastern Indonesia." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {businessUnits.map((b) => {
              const Icon = bizIcons[b.icon] || Zap;
              return (
                <Link key={b.id} to="/business" className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-40 overflow-hidden">
                    <img src={b.image} alt={b.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 to-transparent" />
                    <span className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#C9A45C]"><Icon className="h-5 w-5 text-[#0B1F33]" /></span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-bold text-[#0B1F33]">{b.title}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#C9A45C]">{b.tagline}</p>
                    <p className="line-clamp-3 mt-3 text-sm leading-relaxed text-slate-600">{b.description}</p>
                    <span className="mt-4 flex items-center gap-2 text-sm font-bold text-[#0B1F33]">Learn More <ArrowRight className="h-4 w-4 text-[#C9A45C] transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section id="home-stats" className="relative overflow-hidden bg-[#0B1F33] py-16">
        <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop" alt="" className="absolute inset-0 h-full w-full object-cover opacity-15" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => <StatItem key={s.label} {...s} active={statsVisible} />)}
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" eyebrow="Our Projects" title="Featured Projects" subtitle="A growing portfolio of renewable energy assets across Papua and West Papua." />
            <Link to="/projects" className="flex shrink-0 items-center gap-2 rounded-md border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#0B1F33] transition-colors hover:border-[#C9A45C]">View All Projects <ArrowRight className="h-4 w-4 text-[#C9A45C]" /></Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {cats.map((c) => {
              const Icon = c === "All" ? Zap : catIcons[c];
              return (
                <button key={c} onClick={() => setProjFilter(c)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${projFilter === c ? "bg-[#0B1F33] text-white" : "bg-[#F5F7FA] text-slate-600 hover:bg-slate-200"}`}>
                  {Icon && <Icon className="h-4 w-4 text-[#C9A45C]" />} {c}
                </button>
              );
            })}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => <ProjectCard key={p.id} p={p} />)}
          </div>
          {filtered.length === 0 && <p className="mt-10 rounded-xl bg-[#F5F7FA] py-10 text-center text-sm text-slate-500">No projects in this category yet.</p>}
        </div>
      </section>

      {/* NEWS PREVIEW */}
      <section className="bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading align="left" eyebrow="News & Updates" title="Latest News & Announcements" subtitle="Company news, project milestones, and financial updates from PT. Sorong Energi." />
            <Link to="/news" className="flex shrink-0 items-center gap-2 rounded-md border border-slate-300 px-5 py-2.5 text-sm font-bold text-[#0B1F33] transition-colors hover:border-[#C9A45C]">All News <ArrowRight className="h-4 w-4 text-[#C9A45C]" /></Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.slice(0, 3).map((n) => <NewsCard key={n.id} n={n} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#0B1F33] py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33] via-[#132E4A] to-[#0B1F33]" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 lg:flex-row lg:text-left lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-white md:text-4xl">Partner with us to power the future</h2>
            <p className="mt-3 max-w-xl text-white/65">Whether you are an investor, partner, or community leader — let's build Indonesia's clean energy transition together.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="flex items-center gap-2 rounded-md bg-[#C9A45C] px-6 py-3.5 text-sm font-bold text-[#0B1F33] transition-colors hover:bg-[#A98842] hover:text-white">Contact Us <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/business" className="flex items-center gap-2 rounded-md border border-white/30 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#C9A45C] hover:text-[#C9A45C]">Our Business</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
