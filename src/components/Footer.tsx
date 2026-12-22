import { Link } from "react-router-dom";
import { Zap, MapPin, Phone, Mail, Clock, ArrowRight, Globe, Share2, AtSign, Play, MessageCircle } from "lucide-react";
import { companyInfo } from "../data/mockData";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Vision & Mission", to: "/vision-mission" },
  { label: "Our Business", to: "/business" },
  { label: "Our Projects", to: "/projects" },
  { label: "News & Updates", to: "/news" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact Us", to: "/contact" },
];

const businessLinks = [
  { label: "Power Generation", to: "/business" },
  { label: "Transmission & Distribution", to: "/business" },
  { label: "EPC & O&M Services", to: "/business" },
  { label: "Energy Services & Storage", to: "/business" },
  { label: "Featured Projects", to: "/projects" },
  { label: "Latest News", to: "/news" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1F33] text-white">
      <div className="h-1 bg-gradient-to-r from-[#C9A45C] via-[#E8D5A8] to-[#C9A45C]" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10">
                <Zap className="h-6 w-6 text-[#C9A45C]" fill="#C9A45C" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-extrabold tracking-tight">SORONG <span className="text-[#C9A45C]">ENERGI</span></span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">PT. Sorong Energi Tbk.</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              An Indonesian energy company delivering reliable, sustainable power across Nusantara — from Papua to the nation.
            </p>
            <div className="mt-5 flex gap-2">
              {[Globe, Share2, AtSign, Play, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" onClick={(e) => e.preventDefault()} aria-label="Social link" className="flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white/70 transition-colors hover:bg-[#C9A45C] hover:text-[#0B1F33]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#C9A45C]">Quick Links</h4>
            <ul className="mt-5 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
                    <ArrowRight className="h-3.5 w-3.5 text-[#C9A45C] opacity-0 transition-opacity group-hover:opacity-100" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#C9A45C]">Our Business</h4>
            <ul className="mt-5 space-y-2.5">
              {businessLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="group flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
                    <ArrowRight className="h-3.5 w-3.5 text-[#C9A45C] opacity-0 transition-opacity group-hover:opacity-100" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-[#C9A45C]">Contact Info</h4>
            <ul className="mt-5 space-y-4 text-sm text-white/65">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" /><span>{companyInfo.address}</span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" /><span>{companyInfo.phone}</span></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" /><span>{companyInfo.email}</span></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" /><span>{companyInfo.hours}</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-white/45 sm:px-6 md:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} PT. Sorong Energi Tbk. All rights reserved. {companyInfo.ticker}</p>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">Terms of Use</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
