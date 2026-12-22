import { Link } from "react-router-dom";
import { Zap, Network, HardHat, BatteryCharging, ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";
import PageHero from "../components/PageHero";
import { SectionHeading } from "../components/Cards";
import { businessUnits } from "../data/mockData";

const icons: Record<string, typeof Zap> = { Zap, Network, HardHat, BatteryCharging };

const approach = [
  { step: "01", title: "Identify & Assess", text: "We screen sites for resource quality, grid access, land status, and community readiness — then conduct 12–24 months of measurement and feasibility study." },
  { step: "02", title: "Develop & Permit", text: "Environmental assessment (AMDAL), customary land agreements, PPA negotiation with PLN, and financing structure are completed before construction." },
  { step: "03", title: "Build & Commission", text: "Our EPC teams deliver turnkey projects with local labour, rigorous safety standards, and phased commissioning to the grid." },
  { step: "04", title: "Operate & Optimise", text: "24/7 SCADA monitoring, preventive maintenance, and continuous performance optimisation maximise availability and yield over 25–30 year PPAs." },
];

export default function Business() {
  return (
    <div>
      <PageHero
        title="Our Business"
        subtitle="Four integrated business lines covering the full renewable energy value chain — from generation to storage."
        image="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Our Business" }]}
      />

      {/* BUSINESS UNITS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Business Units" title="What We Do" subtitle="Each business line operates as a profit centre while sharing engineering, community, and corporate capabilities." />
          <div className="mt-14 space-y-10">
            {businessUnits.map((b, i) => {
              const Icon = icons[b.icon] || Zap;
              const flip = i % 2 === 1;
              return (
                <div key={b.id} className={`grid items-center gap-8 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
                  <div className="relative overflow-hidden rounded-2xl">
                    <img src={b.image} alt={b.title} className="h-[320px] w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/60 to-transparent" />
                    <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-[#C9A45C] px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#0B1F33]"><Icon className="h-4 w-4" /> {b.tagline}</span>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-8">
                    <span className="font-display text-sm font-extrabold text-[#C9A45C]">0{i + 1}</span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-[#0B1F33]">{b.title}</h3>
                    <p className="mt-3 leading-relaxed text-slate-600">{b.description}</p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {b.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-sm font-medium text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" /> {pt}</li>
                      ))}
                    </ul>
                    <Link to="/projects" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0B1F33] hover:text-[#A98842]">Related Projects <ArrowRight className="h-4 w-4 text-[#C9A45C]" /></Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="How We Work" title="Our Project Delivery Approach" subtitle="A disciplined four-stage process refined across nine projects in Papua and West Papua." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => (
              <div key={a.step} className="relative rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="font-display text-5xl font-extrabold text-slate-100">{a.step}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0B1F33]">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.text}</p>
                <span className="absolute right-6 top-6 h-1 w-8 rounded-full bg-[#C9A45C]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { t: "For Investors", s: "IDX: SORO — quarterly results, annual reports, and corporate disclosures.", to: "/news", cta: "Investor News" },
              { t: "For Partners & Clients", s: "PPA, EPC, and O&M enquiries — our business development team responds within 10 business days.", to: "/contact", cta: "Start a Conversation" },
              { t: "For Communities", s: "Benefit-sharing, local employment, and community investment programmes in every project area.", to: "/contact", cta: "Community Enquiries" },
            ].map((c) => (
              <Link key={c.t} to={c.to} className="group rounded-2xl bg-[#0B1F33] p-7 transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="flex items-start justify-between">
                  <h3 className="font-display text-xl font-extrabold text-white">{c.t}</h3>
                  <ArrowUpRight className="h-5 w-5 text-[#C9A45C] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{c.s}</p>
                <span className="mt-5 inline-block text-sm font-bold text-[#C9A45C]">{c.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
