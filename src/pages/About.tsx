import { Link } from "react-router-dom";
import { ArrowRight, Award, Users, Leaf, ShieldCheck, Lightbulb, Handshake } from "lucide-react";
import PageHero from "../components/PageHero";
import { SectionHeading } from "../components/Cards";
import { timeline, leadership, stats } from "../data/mockData";

const values = [
  { icon: ShieldCheck, title: "Integrity", text: "We do the right thing, even when no one is watching — in our contracts, our reporting, and our promises to communities." },
  { icon: Lightbulb, title: "Innovation", text: "We pioneer hybrid grids, grid-forming storage, and island renewable systems tailored to eastern Indonesia's challenges." },
  { icon: Handshake, title: "Partnership", text: "We succeed together with PLN, governments, indigenous communities, and investors — never at their expense." },
  { icon: Leaf, title: "Sustainability", text: "Every project is measured by the carbon it avoids and the communities it uplifts, not just the megawatts it delivers." },
  { icon: Users, title: "People First", text: "Our 1,200 employees and thousands of community partners are the foundation of everything we build." },
  { icon: Award, title: "Excellence", text: "We hold ourselves to international engineering and governance standards across every asset we operate." },
];

export default function About() {
  return (
    <div>
      <PageHero
        title="About Us"
        subtitle="PT. Sorong Energi Tbk. — an Indonesian energy company building reliable, sustainable power from Papua to the nation."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "About Us" }]}
      />

      {/* PROFILE */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading align="left" eyebrow="Company Profile" title="Powering Eastern Indonesia Since 2015" />
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600">
              <p>PT. Sorong Energi Tbk. was founded in 2015 in Sorong, Southwest Papua, with a simple conviction: eastern Indonesia deserves the same reliable, affordable, and clean electricity as any region in the nation. A decade later, we operate a 380 MW renewable portfolio across solar, wind, and hydro assets — with geothermal and hybrid projects under construction.</p>
              <p>As a publicly listed company (IDX: SORO), we combine the discipline of public-market governance with the entrepreneurial spirit of a frontier-market pioneer. Our projects are developed in close partnership with PT PLN (Persero), provincial and regency governments, and the indigenous communities whose land and livelihoods we share.</p>
              <p>Our headquarters remains in Sorong, where our story began — a deliberate choice that keeps our leadership close to the communities we serve.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { k: "Founded", v: "2015 · Sorong" },
                { k: "Listed", v: "IDX: SORO (2020)" },
                { k: "Employees", v: "1,200+ people" },
                { k: "Headquarters", v: "Sorong, SW Papua" },
              ].map((i) => (
                <div key={i.k} className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#C9A45C]">{i.k}</p>
                  <p className="mt-1 font-display text-sm font-bold text-[#0B1F33]">{i.v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1200&auto=format&fit=crop" alt="Energy operations" className="h-[480px] w-full rounded-2xl object-cover" />
            <div className="absolute -bottom-6 left-6 right-6 rounded-xl bg-[#0B1F33] p-5 shadow-2xl md:left-10 md:right-auto">
              <p className="font-display text-2xl font-extrabold text-[#C9A45C]">380 MW</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/70">Operating renewable capacity</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#F5F7FA] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-extrabold text-[#0B1F33]">{s.value.toLocaleString()}{s.suffix}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C9A45C]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Journey" title="Milestones That Shaped Us" subtitle="A decade of building renewable energy in eastern Indonesia." />
          <div className="relative mt-14">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-slate-200 md:left-1/2 md:-translate-x-1/2" />
            {timeline.map((t, i) => (
              <div key={t.year} className={`relative mb-10 flex md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"}`}>
                <span className={`absolute top-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-[#C9A45C] font-display text-[10px] font-extrabold text-[#0B1F33] shadow ${i % 2 === 0 ? "left-4 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-1/2" : "left-4 -translate-x-1/2 md:left-0 md:-translate-x-1/2"}`}>{t.year.slice(2)}</span>
                <div className={`ml-14 rounded-xl border border-slate-200 bg-[#F5F7FA] p-5 md:ml-0 ${i % 2 === 0 ? "md:ml-0" : ""}`}>
                  <p className="font-display text-sm font-extrabold text-[#C9A45C]">{t.year}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-[#0B1F33]">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Core Values" title="What We Stand For" subtitle="Six values guide every decision we make — from project design to community partnership." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B1F33]"><v.icon className="h-6 w-6 text-[#C9A45C]" /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F33]">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Leadership" title="Meet Our Leadership Team" subtitle="Experienced energy executives committed to Indonesia's clean energy transition." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((l) => (
              <div key={l.name} className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="h-64 overflow-hidden">
                  <img src={l.image} alt={l.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-bold text-[#0B1F33]">{l.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#C9A45C]">{l.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{l.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#0B1F33] p-8 md:flex-row md:p-10">
            <div>
              <h3 className="font-display text-2xl font-extrabold text-white">Ready to learn more about us?</h3>
              <p className="mt-2 text-sm text-white/65">Explore our vision, mission, and the business behind the energy.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/vision-mission" className="flex items-center gap-2 rounded-md bg-[#C9A45C] px-5 py-3 text-sm font-bold text-[#0B1F33] hover:bg-[#A98842] hover:text-white">Vision & Mission <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/business" className="flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-bold text-white hover:border-[#C9A45C] hover:text-[#C9A45C]">Our Business</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
