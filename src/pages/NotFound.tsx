import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5F7FA] px-4 text-center">
      <p className="font-display text-7xl font-extrabold text-[#C9A45C]">404</p>
      <h1 className="mt-4 font-display text-2xl font-extrabold text-[#0B1F33]">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">The page you are looking for does not exist or has been moved.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/" className="inline-flex items-center gap-2 rounded-md bg-[#0B1F33] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#132E4A]"><Home className="h-4 w-4" /> Go Home</Link>
        <button onClick={() => window.history.back()} className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#0B1F33] hover:bg-slate-50"><ArrowLeft className="h-4 w-4" /> Go Back</button>
      </div>
    </section>
  );
}