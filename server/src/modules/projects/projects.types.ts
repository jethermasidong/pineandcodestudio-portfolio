export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string | null;
  tech_stack: string[];
  client_name: string | null;
  live_url: string | null;
  image_url: string | null;
  created_at: Date;
}

export interface ProjectParams {
  idOrSlug: string;
}