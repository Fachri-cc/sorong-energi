import { useMemo, useState, useEffect } from "react";
import { Search, Zap, Sun, Wind, Droplets, Flame, BatteryCharging, LayoutGrid } from "lucide-react";
import PageHero from "../components/PageHero";
import { ProjectCard } from "../components/Cards";
import { fetchProjects } from "../services/projectService";
import type { Project } from "../data/mockData";

const cats = ["All", "Solar PV", "Wind", "Hydro", "Geothermal", "Hybrid"] as const;
const catIcons: Record<string, typeof Sun> = { "Solar PV": Sun, Wind, Hydro: Droplets, Geothermal: Flame, Hybrid: BatteryCharging, All: LayoutGrid };

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cat, setCat] = useState<string>("All");
  const [status, setStatus] = useState<string>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchProjects().then(({ data, error }) => {
      if (error) setError(error);
      else setProjects(data ?? []);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => projects.filter((p) => {
    if (cat !== "All" && p.category !== cat) return false;
    if (status !== "All" && p.status !== status) return false;
    if (query && !`${p.title} ${p.location} ${p.province}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  }), [cat, status, query, projects]);

  const totalMW = projects.reduce((a, p) => a + p.capacityMW, 0);

  return (
    <div>
      <PageHero
        title="Our Projects"
        subtitle="Nine renewable energy projects across Papua and West Papua — 380 MW operating, with 300+ MW in construction and development."
        image="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Our Projects" }]}
      />

      <section className="bg-[#F5F7FA] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Summary strip */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { v: `${totalMW} MW`, l: "Total Portfolio" },
              { v: "5", l: "Operational" },
              { v: "2", l: "Under Construction" },
              { v: "2", l: "In Development" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm">
                <p className="font-display text-2xl font-extrabold text-[#0B1F33]">{s.v}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#C9A45C]">{s.l}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                {cats.map((c) => {
                  const Icon = catIcons[c];
                  return (
                    <button key={c} onClick={() => setCat(c)} className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${cat === c ? "bg-[#0B1F33] text-white" : "bg-[#F5F7FA] text-slate-600 hover:bg-slate-200"}`}>
                      <Icon className="h-4 w-4 text-[#C9A45C]" /> {c}
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-[#0B1F33] outline-none focus:border-[#C9A45C]">
                  <option value="All">All Statuses</option>
                  <option value="Operational">Operational</option>
                  <option value="Under Construction">Under Construction</option>
                  <option value="Development">Development</option>
                </select>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects…" className="w-full rounded-md border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#C9A45C] sm:w-56" />
                </div>
              </div>
            </div>
          </div>

          <p className="mt-6 text-sm font-medium text-slate-500">Showing <span className="font-bold text-[#0B1F33]">{filtered.length}</span> of {projects.length} projects</p>

          {loading ? (
  <div className="mt-6 text-center text-slate-500">Loading projects…</div>
) : error ? (
  <div className="mt-6 text-center text-red-500">{error}</div>
) : filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => <ProjectCard key={p.id} p={p} />)}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <Zap className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 font-display text-lg font-bold text-[#0B1F33]">No projects match your filters</p>
              <p className="mt-1 text-sm text-slate-500">Try a different category, status, or search term.</p>
              <button onClick={() => { setCat("All"); setStatus("All"); setQuery(""); }} className="mt-5 rounded-md bg-[#0B1F33] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#132E4A]">Reset Filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
