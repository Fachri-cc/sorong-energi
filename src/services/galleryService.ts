import { supabase } from "../lib/supabase";
import type { GalleryItem } from "../data/mockData";

interface GalleryRow {
  id: string;
  title: string;
  category: GalleryItem["category"];
  image_url: string;
  location: string;
  date: string;
}

function mapGallery(row: GalleryRow): GalleryItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    image: row.image_url,
    location: row.location,
    date: row.date,
  };
}

export async function fetchGallery(): Promise<{ data: GalleryItem[] | null; error: string | null }> {
  const { data, error } = await supabase.from("gallery_items").select("*").order("date", { ascending: false });
  if (error) return { data: null, error: error.message };
  return { data: (data ?? []).map((r: any) => mapGallery(r as GalleryRow)), error: null };
}
