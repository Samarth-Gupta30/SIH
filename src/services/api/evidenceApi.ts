import { apiClient } from './client';
import { EvidenceRecord, ApiResponse } from '../../types';
import { INITIAL_EVIDENCE_RECORDS } from '../../data/mockData';

let mockEvidenceStore: EvidenceRecord[] = [...INITIAL_EVIDENCE_RECORDS];

export const evidenceApi = {
  async getEvidence(params?: { violationType?: string; camera?: string; search?: string }): Promise<ApiResponse<EvidenceRecord[]>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 140));
      let list = [...mockEvidenceStore];

      if (params?.search) {
        const q = params.search.toLowerCase();
        list = list.filter(e => e.vehiclePlate.toLowerCase().includes(q) || e.code.toLowerCase().includes(q));
      }
      if (params?.violationType && params.violationType !== 'ALL') {
        list = list.filter(e => e.violationType === params.violationType);
      }
      if (params?.camera && params.camera !== 'ALL') {
        list = list.filter(e => e.camera === params.camera);
      }

      return {
        success: true,
        data: list,
        timestamp: new Date().toISOString(),
        meta: { total: list.length }
      };
    }
    return apiClient.get<EvidenceRecord[]>('/api/evidence', params);
  },

  async getEvidenceById(evidenceId: string): Promise<ApiResponse<EvidenceRecord>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 80));
      const match = mockEvidenceStore.find(e => e.id === evidenceId || e.code === evidenceId);
      if (!match) {
        throw new Error(`Evidence ${evidenceId} not found`);
      }
      return {
        success: true,
        data: match,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get<EvidenceRecord>(`/api/evidence/${evidenceId}`);
  }
};
