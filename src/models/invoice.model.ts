export interface LineItem {
  name: string;
  description: string;
  discount_percent: number | null;
  price_cents: number;
  quantity: number;
}

export interface Invoice {
  id: string;
  client: string;
  attn: string;
  due_date: string;
  notes: string;
  projects: LineItem[];
  services: LineItem[];
  created_at: string;
  original_currency?: string;
}
