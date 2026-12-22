import { supabase } from "../lib/supabase";
import type { NewsItem } from "../data/mockData";

interface NewsRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  published_date: string;
  read_time: string;
  excerpt: string;
  image_url: string;
  author: string;
  featured: boolean | null;
  content: string[] | null;
  tags: string[] | null;
}

function mapNews(row: NewsRow): NewsItem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    date: row.published_date,
    readTime: row.read_time,
    excerpt: row.excerpt,
    image: row.image_url,
    author: row.author,
    featured: row.featured ?? false,
    content: row.content ?? [],
    tags: row.tags ?? [],
  };
}

export async function fetchNews(): Promise<{ data: NewsItem[] | null; error: string | null }> {
  const { data, error } = await supabase.from("news_items").select("*").order("published_date", { ascending: false });
  if (error) return { data: null, error: error.message };
  return { data: (data ?? []).map((r: any) => mapNews(r as NewsRow)), error: null };
}

export async function fetchNewsBySlug(slug: string): Promise<{ data: NewsItem | null; error: string | null }> {
  const { data, error } = await supabase.from("news_items").select("*").eq("slug", slug).single();
  if (error) return { data: null, error: error.message };
  return { data: mapNews(data as NewsRow), error: null };
}
