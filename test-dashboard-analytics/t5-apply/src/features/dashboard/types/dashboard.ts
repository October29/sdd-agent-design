/**
 * Types: Dashboard Analytics
 * Domain: Implementation
 * Skill: sdd-apply (code writing)
 */

export type Theme = 'light' | 'dark';

export type DateRangePreset = '7d' | '30d' | '90d' | 'custom';

export interface DateRange {
  start: Date;
  end: Date;
  preset?: DateRangePreset;
}

export interface KPIData {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  format: 'currency' | 'percentage' | 'number';
  trend: 'up' | 'down' | 'neutral';
  sparklineData: number[];
}

export interface TimeSeriesData {
  date: string;
  revenue: number;
  users: number;
}

export interface CategoryData {
  category: string;
  value: number;
  color?: string;
}

export interface TableRow {
  id: string;
  date: string;
  userId: string;
  userEmail: string;
  plan: 'free' | 'starter' | 'pro' | 'enterprise';
  revenue: number;
  status: 'active' | 'churned' | 'trial';
  lastActive: string;
}

export interface DashboardData {
  kpis: KPIData[];
  timeSeries: TimeSeriesData[];
  categories: CategoryData[];
  tableData: TableRow[];
  totalRows: number;
}

export interface DashboardQuery {
  startDate: string;
  endDate: string;
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface DashboardResponse {
  data: DashboardData;
  meta: {
    total: number;
    page: number;
    limit: number;
    hasMore: boolean;
  };
}
