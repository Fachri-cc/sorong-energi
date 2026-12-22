import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Zap, Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { companyInfo } from "../data/mockData";

const links = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Vision & Mission", to: "/vision-mission" },
  { label: "Our Business", to: "/business" },
  { label: "Our Projects", to: "/projects" },
  { label: "News & Updates", to: "/news" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); window.scrollTo({ top: 0 }); }, [location.pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top bar */}
      <div className="hidden bg-[#071627] text-white/80 text-xs md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-[#C9A45C]" /> {companyInfo.phone}</span>
            <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-[#C9A45C]" /> {companyInfo.email}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/50">{companyInfo.ticker}</span>
            <span className="h-3 w-px bg-white/20" />
            <span>{companyInfo.hours}</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`border-b transition-all ${scrolled ? "border-slate-200 bg-white/95 shadow-[0_4px_24px_rgba(11,31,51,0.08)] backdrop-blur" : "border-transparent bg-white"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0B1F33]">
              <Zap className="h-6 w-6 text-[#C9A45C]" fill="#C9A45C" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold tracking-tight text-[#0B1F33]">SORONG <span className="text-[#C9A45C]">ENERGI</span></span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">PT. Sorong Energi Tbk.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 text-[13px] font-semibold transition-colors ${
                    isActive ? "text-[#0B1F33] after:mx-auto after:mt-1 after:block after:h-0.5 after:w-6 after:rounded-full after:bg-[#C9A45C]" : "text-slate-600 hover:text-[#0B1F33]"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="ml-3 rounded-md bg-[#C9A45C] px-4 py-2.5 text-[13px] font-bold text-[#0B1F33] transition-colors hover:bg-[#A98842] hover:text-white">
              Get in Touch
            </Link>
          </nav>

          <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 text-[#0B1F33] lg:hidden" aria-label="Toggle menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="border-t border-slate-100 bg-white px-4 pb-6 pt-2 lg:hidden">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-slate-50 py-3.5 text-sm font-semibold ${isActive ? "text-[#0B1F33]" : "text-slate-600"}`
                }
              >
                {l.label}
                <ChevronDown className="h-4 w-4 -rotate-90 text-[#C9A45C]" />
              </NavLink>
            ))}
            <Link to="/contact" className="mt-4 block rounded-md bg-[#C9A45C] py-3 text-center text-sm font-bold text-[#0B1F33]">Get in Touch</Link>
            <p className="mt-4 text-center text-xs text-slate-500">{companyInfo.phone} · {companyInfo.email}</p>
          </nav>
        )}
      </div>
    </header>
  );
}
