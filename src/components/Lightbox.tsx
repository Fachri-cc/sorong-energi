import { useCallback, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import type { GalleryItem } from "../data/mockData";

interface Props {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}

export default function Lightbox({ items, index, onClose, onNavigate }: Props) {
  const prev = useCallback(() => { if (index !== null) onNavigate((index - 1 + items.length) % items.length); }, [index, items.length, onNavigate]);
  const next = useCallback(() => { if (index !== null) onNavigate((index + 1) % items.length); }, [index, items.length, onNavigate]);

  useEffect(() => {
    if (index === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", handler); document.body.style.overflow = ""; };
  }, [index, onClose, prev, next]);

  if (index === null) return null;
  const item = items[index];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071627]/95 p-4 backdrop-blur-sm" onClick={onClose}>
      <button onClick={onClose} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#C9A45C] hover:text-[#0B1F33]" aria-label="Close"><X className="h-6 w-6" /></button>
      <span className="absolute left-4 top-5 text-sm font-semibold text-white/70">{index + 1} / {items.length}</span>

      <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#C9A45C] hover:text-[#0B1F33] md:left-6" aria-label="Previous"><ChevronLeft className="h-6 w-6" /></button>
      <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#C9A45C] hover:text-[#0B1F33] md:right-6" aria-label="Next"><ChevronRight className="h-6 w-6" /></button>

      <figure className="max-h-[85vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <img src={item.image} alt={item.title} className="max-h-[70vh] w-full rounded-xl object-contain" />
        <figcaption className="mt-4 flex flex-col items-center justify-between gap-2 text-center md:flex-row md:text-left">
          <div>
            <p className="font-display text-lg font-bold text-white">{item.title}</p>
            <p className="mt-1 flex items-center justify-center gap-4 text-sm text-white/60 md:justify-start">
              <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#C9A45C]" /> {item.location}</span>
              <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-[#C9A45C]" /> {item.date}</span>
            </p>
          </div>
          <span className="rounded-full bg-[#C9A45C] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#0B1F33]">{item.category}</span>
        </figcaption>
      </figure>
    </div>
  );
}
