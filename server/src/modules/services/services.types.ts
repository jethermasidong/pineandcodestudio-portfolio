export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string | null;
  starting_price: number | null;
  created_at: Date;
}

export interface ServiceParams {
  idOrSlug: string;
}