/**
 * Hooks: useDashboardData
 * Domain: Implementation
 * Skill: sdd-apply (code writing)
 */

import { useQuery } from '@tanstack/react-query';
import type { DashboardQuery, DashboardResponse } from '../types/dashboard';

const fetchDashboardData = async (query: DashboardQuery): Promise<DashboardResponse> => {
  // Simulated API call - replace with actual endpoint
  const response = await fetch(`/api/analytics/dashboard?${new URLSearchParams({
    startDate: query.startDate,
    endDate: query.endDate,
    page: query.page?.toString() || '1',
    limit: query.limit?.toString() || '25',
    ...(query.search && { search: query.search }),
    ...(query.sortBy && { sortBy: query.sortBy }),
    ...(query.sortOrder && { sortOrder: query.sortOrder }),
  })}`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch dashboard data');
  }
  
  return response.json();
};

export const useDashboardData = (query: DashboardQuery) => {
  return useQuery({
    queryKey: ['dashboard', query],
    queryFn: () => fetchDashboardData(query),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    placeholderData: (previousData) => previousData,
  });
};
