import { apiClient } from './client';
import { Violation, ApiResponse } from '../../types';
import { INITIAL_VIOLATIONS } from '../../data/mockData';

let mockViolationsStore: Violation[] = [...INITIAL_VIOLATIONS];

export const violationApi = {
  async getViolations(params?: { status?: string; type?: string; camera?: string }): Promise<ApiResponse<Violation[]>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 150));
      let list = [...mockViolationsStore];

      if (params?.status && params.status !== 'ALL') {
        list = list.filter(v => v.status === params.status);
      }
      if (params?.type && params.type !== 'ALL') {
        list = list.filter(v => v.type === params.type);
      }
      if (params?.camera && params.camera !== 'ALL') {
        list = list.filter(v => v.camera === params.camera);
      }

      return {
        success: true,
        data: list,
        timestamp: new Date().toISOString(),
        meta: { total: list.length }
      };
    }
    return apiClient.get<Violation[]>('/api/violations', params);
  },

  async getViolationById(violationId: string): Promise<ApiResponse<Violation>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 80));
      const match = mockViolationsStore.find(v => v.id === violationId || v.code === violationId);
      if (!match) {
        throw new Error(`Violation ${violationId} not found`);
      }
      return {
        success: true,
        data: match,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get<Violation>(`/api/violations/${violationId}`);
  },

  async verifyViolation(violationId: string, notes?: string, operatorName: string = 'Officer V. Sharma'): Promise<ApiResponse<Violation>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 200));
      mockViolationsStore = mockViolationsStore.map(v => {
        if (v.id === violationId || v.code === violationId) {
          return {
            ...v,
            status: 'Verified',
            reviewedBy: `${operatorName} (Authorized Operator)`,
            reviewedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            operatorNotes: notes || 'Confirmed by manual operator review. Official electronic challan issued.'
          };
        }
        return v;
      });

      const updated = mockViolationsStore.find(v => v.id === violationId || v.code === violationId)!;
      return {
        success: true,
        data: updated,
        message: `Violation ${updated.code} verified and escalated to enforcement.`,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.post<Violation>(`/api/violations/${violationId}/verify`, { notes, operatorName });
  },

  async dismissViolation(violationId: string, notes?: string, operatorName: string = 'Officer V. Sharma'): Promise<ApiResponse<Violation>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 200));
      mockViolationsStore = mockViolationsStore.map(v => {
        if (v.id === violationId || v.code === violationId) {
          return {
            ...v,
            status: 'Dismissed',
            reviewedBy: `${operatorName} (Authorized Operator)`,
            reviewedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            operatorNotes: notes || 'Dismissed: Operator reviewed CCTV; marked as false positive.'
          };
        }
        return v;
      });

      const updated = mockViolationsStore.find(v => v.id === violationId || v.code === violationId)!;
      return {
        success: true,
        data: updated,
        message: `Violation ${updated.code} dismissed with audit reason.`,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.post<Violation>(`/api/violations/${violationId}/dismiss`, { notes, operatorName });
  }
};
