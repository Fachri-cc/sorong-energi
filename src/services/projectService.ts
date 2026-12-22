import { supabase } from "../lib/supabase";
import type { Project } from "../data/mockData";

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  category: Project["category"];
  status: Project["status"];
  location: string;
  province: string;
  capacity: string;
  capacity_mw: number;
  year: string;
  image_url: string;
  description: string;
  overview: string[] | null;
  specs: { label: string; value: string }[] | null;
  highlights: string[] | null;
  client: string;
  duration: string;
}

interface ProjectGalleryRow {
  id: string;
  project_id: string;
  image_url: string;
  sort_order: number | null;
}

function mapProject(row: ProjectRow, gallery: ProjectGalleryRow[]): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    status: row.status,
    location: row.location,
    province: row.province,
    capacity: row.capacity,
    capacityMW: row.capacity_mw,
    year: row.year,
    image: row.image_url,
    gallery: gallery
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((g) => g.image_url),
    description: row.description,
    overview: row.overview ?? [],
    specs: row.specs ?? [],
    highlights: row.highlights ?? [],
    client: row.client,
    duration: row.duration,
  };
}

export async function fetchProjects(): Promise<{ data: Project[] | null; error: string | null }> {
  const { data: projects, error } = await supabase
    .from("projects")
    .select("*, project_gallery(image_url, sort_order)");
  if (error) return { data: null, error: error.message };
  const mapped = (projects ?? []).map((row: any) => {
    const gallery = Array.isArray(row.project_gallery) ? row.project_gallery : [];
    const { project_gallery, ...rest } = row;
    return mapProject(rest as ProjectRow, gallery as ProjectGalleryRow[]);
  });
  return { data: mapped, error: null };
}

export async function fetchProjectBySlug(slug: string): Promise<{ data: Project | null; error: string | null }> {
  const { data, error } = await supabase
    .from("projects")
    .select("*, project_gallery(image_url, sort_order)")
    .eq("slug", slug)
    .single();
  if (error) return { data: null, error: error.message };
  const gallery = Array.isArray(data.project_gallery) ? data.project_gallery : [];
  const { project_gallery, ...rest } = data;
  return { data: mapProject(rest as ProjectRow, gallery as ProjectGalleryRow[]), error: null };
}
