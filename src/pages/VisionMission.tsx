import { Link } from "react-router-dom";
import { Eye, Target, Compass, Globe2, ArrowRight, CheckCircle2 } from "lucide-react";
import PageHero from "../components/PageHero";
import { SectionHeading } from "../components/Cards";

const missions = [
  { n: "01", title: "Develop world-class renewable assets", text: "We develop utility-scale solar, wind, hydro, and geothermal projects to international engineering standards, delivered on time and on budget." },
  { n: "02", title: "Deliver reliable, affordable power", text: "Through long-term partnerships with PLN and efficient operations, we supply electricity that communities and industry can depend on." },
  { n: "03", title: "Partner with indigenous communities", text: "We share benefits fairly with customary landowners, prioritise local employment, and invest in education, health, and water access." },
  { n: "04", title: "Protect the environment we depend on", text: "Every project undergoes rigorous environmental assessment, with biodiversity monitoring and carbon reduction measured and reported annually." },
  { n: "05", title: "Create long-term shareholder value", text: "As a listed company, we balance growth investment with disciplined capital management and transparent governance for our investors." },
  { n: "06", title: "Build local capability", text: "We train and employ local technicians, engineers, and managers — building an energy workforce rooted in eastern Indonesia." },
];

const commitments = [
  { title: "Net-zero operations by 2035", text: "Our own operations will be carbon-neutral through efficiency, renewable self-supply, and verified offsets for residual emissions." },
  { title: "500 MW portfolio by 2028", text: "With geothermal, hybrid, wind, and hydro projects in construction and development, we are on track to exceed 500 MW of capacity." },
  { title: "100% local workforce target", text: "We aim for at least 80% of operational roles to be filled by residents of Papua and West Papua by 2027." },
  { title: "Annual impact reporting", text: "We publish an annual sustainability report covering carbon avoided, community investment, and governance performance." },
];

export default function VisionMission() {
  return (
    <div>
      <PageHero
        title="Vision & Mission"
        subtitle="The purpose that drives every megawatt we build and every partnership we form."
        image="https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Vision & Mission" }]}
      />

      {/* VISION */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-6 lg:grid-cols-5">
            <div className="relative overflow-hidden rounded-2xl bg-[#0B1F33] p-8 md:p-12 lg:col-span-3">
              <img src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1600&auto=format&fit=crop" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C9A45C]"><Eye className="h-7 w-7 text-[#0B1F33]" /></span>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C]">Our Vision</p>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white md:text-4xl">
                  "To be Indonesia's most trusted renewable energy company — powering a prosperous, sustainable future for eastern Indonesia and the nation."
                </h2>
                <p className="mt-6 max-w-xl leading-relaxed text-white/65">
                  We envision an eastern Indonesia where every village, city, and industry is powered by clean, reliable energy — where renewable abundance creates local jobs, protects irreplaceable ecosystems, and strengthens the nation's energy security.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-2">
              <div className="flex-1 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F33]"><Target className="h-6 w-6 text-[#C9A45C]" /></span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-[#C9A45C]">Our Mission</p>
                <p className="mt-3 font-display text-xl font-bold leading-snug text-[#0B1F33]">To develop, build, and operate renewable energy assets that deliver reliable power, shared prosperity, and a cleaner future.</p>
              </div>
              <div className="rounded-2xl bg-[#C9A45C] p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F33]"><Compass className="h-6 w-6 text-[#C9A45C]" /></span>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-[#0B1F33]/70">Our Promise</p>
                <p className="mt-3 font-display text-lg font-bold leading-snug text-[#0B1F33]">Clean energy, honestly delivered — measured by carbon avoided and communities uplifted.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION DETAIL */}
      <section className="bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Mission in Action" title="Six Commitments Behind Our Mission" subtitle="How we translate our purpose into measurable action across every project and partnership." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {missions.map((m) => (
              <div key={m.n} className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-slate-200 transition-colors group-hover:text-[#C9A45C]">{m.n}</span>
                  <span className="h-1 w-10 rounded-full bg-[#C9A45C]" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B1F33]">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200&auto=format&fit=crop" alt="Solar farm" className="h-[440px] w-full rounded-2xl object-cover" />
            <div className="absolute -bottom-6 right-6 rounded-xl bg-[#C9A45C] p-5 shadow-2xl">
              <p className="font-display text-2xl font-extrabold text-[#0B1F33]">890 kt</p>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0B1F33]/70">CO₂ avoided annually</p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading align="left" eyebrow="Sustainability Commitment" title="Energy That Sustains — Not Just Supplies" subtitle="Our sustainability commitments are embedded in project design, operations, and corporate governance." />
            <ul className="mt-6 space-y-5">
              {commitments.map((c) => (
                <li key={c.title} className="flex gap-4">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#C9A45C]" />
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0B1F33]">{c.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/projects" className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#0B1F33] px-6 py-3 text-sm font-bold text-white hover:bg-[#132E4A]">See Our Projects <ArrowRight className="h-4 w-4 text-[#C9A45C]" /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B1F33] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 lg:flex-row lg:text-left lg:px-8">
          <div className="flex items-start gap-4 text-left">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#C9A45C] md:flex"><Globe2 className="h-7 w-7 text-[#0B1F33]" /></span>
            <div>
              <h2 className="font-display text-3xl font-extrabold text-white">Join us in powering the future</h2>
              <p className="mt-2 max-w-xl text-white/65">Partner, invest, or build with us — there is a place for you in Indonesia's energy transition.</p>
            </div>
          </div>
          <Link to="/contact" className="flex shrink-0 items-center gap-2 rounded-md bg-[#C9A45C] px-6 py-3.5 text-sm font-bold text-[#0B1F33] hover:bg-[#A98842] hover:text-white">Contact Us <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}
