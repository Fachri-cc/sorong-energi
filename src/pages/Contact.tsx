import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ChevronDown, Building2, Landmark } from "lucide-react";
import PageHero from "../components/PageHero";
import { SectionHeading } from "../components/Cards";
import { companyInfo, faqs } from "../data/mockData";

interface FormState { name: string; email: string; phone: string; subject: string; message: string; }
interface Errors { name?: string; email?: string; phone?: string; subject?: string; message?: string; }

const subjects = ["General Enquiry", "Business Partnership", "Investor Relations", "Project Proposal", "Careers", "Media Enquiry", "Community & CSR"];

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", subject: "General Enquiry", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.email.trim()) e.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address.";
    if (form.phone && !/^[+\d][\d\s\-()]{6,}$/.test(form.phone)) e.phone = "Please enter a valid phone number.";
    if (!form.subject) e.subject = "Please select a subject.";
    if (!form.message.trim()) e.message = "Message is required.";
    else if (form.message.trim().length < 10) e.message = "Message must be at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setSubmitted(true);
  };

  const update = (k: keyof FormState, v: string) => {
    setForm({ ...form, [k]: v });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const inputCls = (err?: string) => `w-full rounded-md border bg-white px-3.5 py-3 text-sm text-[#0B1F33] outline-none transition-colors placeholder:text-slate-400 ${err ? "border-red-400 focus:border-red-500" : "border-slate-300 focus:border-[#C9A45C]"}`;

  return (
    <div>
      <PageHero
        title="Contact Us"
        subtitle="We welcome enquiries from partners, investors, communities, and media. Our team responds within 2 business days."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop"
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="bg-[#F5F7FA] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* INFO */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl bg-[#0B1F33] p-7 text-white">
              <h2 className="font-display text-xl font-extrabold">Head Office</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" /><span>{companyInfo.address}</span></li>
                <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" /><span>{companyInfo.phone}<br /><span className="text-white/50">Fax: {companyInfo.fax}</span></span></li>
                <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" /><span>{companyInfo.email}<br /><span className="text-white/50">Business: {companyInfo.businessEmail}</span></span></li>
                <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A45C]" /><span>{companyInfo.hours}</span></li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5F7FA]"><Landmark className="h-5 w-5 text-[#C9A45C]" /></span>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B1F33]">Jakarta Liaison Office</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#C9A45C]">Investor & Government Relations</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{companyInfo.jakartaOffice}</p>
              <p className="mt-2 text-sm text-slate-600">Investor Relations: <span className="font-semibold text-[#0B1F33]">{companyInfo.investorEmail}</span></p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3">
                <Building2 className="h-4 w-4 text-[#C9A45C]" />
                <span className="text-sm font-bold text-[#0B1F33]">Find Us — Sorong, Southwest Papua</span>
              </div>
              <div className="relative h-52 bg-[#0B1F33]">
                <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1200&auto=format&fit=crop" alt="Map area" className="h-full w-full object-cover opacity-40" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A45C] shadow-lg"><MapPin className="h-6 w-6 text-[#0B1F33]" /></span>
                  <p className="mt-3 font-display text-sm font-bold text-white">PT. Sorong Energi Tbk.</p>
                  <p className="text-xs text-white/60">Jl. Ahmad Yani No. 88, Sorong</p>
                  <a href="https://maps.google.com/?q=Sorong,+Southwest+Papua" target="_blank" rel="noreferrer" className="mt-3 rounded-md bg-white px-4 py-2 text-xs font-bold text-[#0B1F33] hover:bg-[#C9A45C]">Open in Google Maps</a>
                </div>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-9">
              {submitted ? (
                <div className="py-10 text-center">
                  <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50"><CheckCircle2 className="h-10 w-10 text-emerald-500" /></span>
                  <h2 className="mt-6 font-display text-2xl font-extrabold text-[#0B1F33]">Message Sent Successfully!</h2>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate-600">Thank you, <span className="font-bold text-[#0B1F33]">{form.name}</span>. Your message regarding "<span className="font-bold text-[#0B1F33]">{form.subject}</span>" has been received. Our team will respond to <span className="font-bold text-[#0B1F33]">{form.email}</span> within 2 business days.</p>
                  <div className="mx-auto mt-6 max-w-md rounded-xl bg-[#F5F7FA] p-4 text-left text-sm text-slate-600">
                    <p className="font-bold text-[#0B1F33]">Reference Number</p>
                    <p className="mt-1 font-mono text-[#C9A45C]">SE-{new Date().getFullYear()}-{Math.floor(1000 + Math.random() * 9000)}</p>
                  </div>
                  <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "General Enquiry", message: "" }); }} className="mt-8 rounded-md bg-[#0B1F33] px-6 py-3 text-sm font-bold text-white hover:bg-[#132E4A]">Send Another Message</button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-extrabold text-[#0B1F33]">Send Us a Message</h2>
                  <p className="mt-2 text-sm text-slate-500">Fields marked with an asterisk (*) are required.</p>
                  <form onSubmit={onSubmit} noValidate className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-[#0B1F33]">Full Name *</label>
                      <input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Budi Santoso" className={inputCls(errors.name)} />
                      {errors.name && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-[#0B1F33]">Email Address *</label>
                      <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@company.co.id" className={inputCls(errors.email)} />
                      {errors.email && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-[#0B1F33]">Phone Number</label>
                      <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+62 812 3456 7890" className={inputCls(errors.phone)} />
                      {errors.phone && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-[#0B1F33]">Subject *</label>
                      <select value={form.subject} onChange={(e) => update("subject", e.target.value)} className={inputCls(errors.subject)}>
                        {subjects.map((s) => <option key={s}>{s}</option>)}
                      </select>
                      {errors.subject && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.subject}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-sm font-semibold text-[#0B1F33]">Message *</label>
                      <textarea value={form.message} onChange={(e) => update("message", e.target.value)} rows={6} placeholder="Write your message here…" className={inputCls(errors.message)} />
                      {errors.message && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.message}</p>}
                      <p className="mt-1 text-right text-xs text-slate-400">{form.message.length} characters</p>
                    </div>
                    <div className="sm:col-span-2">
<button type="submit" disabled={submitting} className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C9A45C] py-3.5 text-sm font-bold text-[#0B1F33] transition-colors hover:bg-[#A98842] hover:text-white disabled:opacity-60 sm:w-auto sm:px-8">
                         <Send className="h-4 w-4" /> {submitting ? "Sending…" : "Send Message"}
                       </button>
                      <p className="mt-3 text-xs leading-relaxed text-slate-400">By submitting this form, you agree to be contacted regarding your enquiry. Your information is handled in accordance with our Privacy Policy.</p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" subtitle="Quick answers to common questions about working with PT. Sorong Energi." />
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FA]">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left">
                  <span className="font-display text-[15px] font-bold text-[#0B1F33]">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-[#C9A45C] transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && <p className="border-t border-slate-200 bg-white px-6 py-4 text-sm leading-relaxed text-slate-600">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
