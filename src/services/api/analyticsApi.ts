import { apiClient } from './client';
import { AnalyticsData, ApiResponse } from '../../types';
import { MOCK_ANALYTICS } from '../../data/mockData';

export const analyticsApi = {
  async getOccupancy(): Promise<ApiResponse<AnalyticsData['hourlyOccupancy']>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 100));
      return {
        success: true,
        data: MOCK_ANALYTICS.hourlyOccupancy,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get('/api/analytics/occupancy');
  },

  async getRevenue(): Promise<ApiResponse<AnalyticsData['dailyRevenue']>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 100));
      return {
        success: true,
        data: MOCK_ANALYTICS.dailyRevenue,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get('/api/analytics/revenue');
  },

  async getTraffic(): Promise<ApiResponse<AnalyticsData['vehicleTraffic']>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 100));
      return {
        success: true,
        data: MOCK_ANALYTICS.vehicleTraffic,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get('/api/analytics/traffic');
  },

  async getViolations(): Promise<ApiResponse<AnalyticsData['violationsByType']>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 100));
      return {
        success: true,
        data: MOCK_ANALYTICS.violationsByType,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get('/api/analytics/violations');
  },

  async getZoneComparison(): Promise<ApiResponse<AnalyticsData['zoneComparison']>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 120));
      return {
        success: true,
        data: MOCK_ANALYTICS.zoneComparison,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get('/api/analytics/zone-comparison');
  }
};
