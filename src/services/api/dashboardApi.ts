import { apiClient } from './client';
import { SystemStats, ActivityEvent, ApiResponse } from '../../types';
import { INITIAL_SYSTEM_STATS, INITIAL_ACTIVITY_EVENTS } from '../../data/mockData';

export const dashboardApi = {
  async getSummary(): Promise<ApiResponse<SystemStats>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 120));
      return {
        success: true,
        data: { ...INITIAL_SYSTEM_STATS },
        timestamp: new Date().toISOString(),
      };
    }
    return apiClient.get<SystemStats>('/api/dashboard/summary');
  },

  async getActivity(limit: number = 10): Promise<ApiResponse<ActivityEvent[]>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 100));
      return {
        success: true,
        data: INITIAL_ACTIVITY_EVENTS.slice(0, limit),
        timestamp: new Date().toISOString(),
      };
    }
    return apiClient.get<ActivityEvent[]>('/api/dashboard/activity', { limit });
  }
};
