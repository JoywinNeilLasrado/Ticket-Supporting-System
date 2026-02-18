export interface Ticket {
  id: number;
  title: string;
  description: string;
  category: 'billing' | 'technical' | 'account' | 'general';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  created_at: string;
}

export interface CreateTicketData {
  title: string;
  description: string;
  category: string;
  priority: string;
}

export interface UpdateTicketData {
  status?: string;
  category?: string;
  priority?: string;
}

export interface StatsData {
  total_tickets: number;
  open_tickets: number;
  avg_tickets_per_day: number;
  priority_breakdown: Record<string, number>;
  category_breakdown: Record<string, number>;
}

export interface ClassifyResponse {
  suggested_category: string;
  suggested_priority: string;
  error?: string;
}
