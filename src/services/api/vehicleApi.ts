import { apiClient } from './client';
import { VehicleRecord, PaginationParams, ApiResponse } from '../../types';
import { INITIAL_VEHICLE_RECORDS } from '../../data/mockData';

let mockVehiclesStore: VehicleRecord[] = [...INITIAL_VEHICLE_RECORDS];

export const vehicleApi = {
  async getVehicles(params?: PaginationParams & { status?: string; vehicleType?: string }): Promise<ApiResponse<VehicleRecord[]>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 160));
      let list = [...mockVehiclesStore];

      if (params?.search) {
        const q = params.search.toLowerCase();
        list = list.filter(v => 
          v.plateNumber.toLowerCase().includes(q) ||
          v.makeModel.toLowerCase().includes(q) ||
          (v.currentSlot && v.currentSlot.toLowerCase().includes(q))
        );
      }

      if (params?.status && params.status !== 'ALL') {
        list = list.filter(v => v.status === params.status);
      }

      return {
        success: true,
        data: list,
        timestamp: new Date().toISOString(),
        meta: {
          total: list.length,
          page: params?.page || 1,
          pageSize: params?.pageSize || 10,
          totalPages: Math.ceil(list.length / (params?.pageSize || 10)) || 1
        }
      };
    }
    return apiClient.get<VehicleRecord[]>('/api/vehicles', params as any);
  },

  async getVehicleById(vehicleId: string): Promise<ApiResponse<VehicleRecord>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 90));
      const match = mockVehiclesStore.find(v => v.id === vehicleId || v.plateNumber === vehicleId);
      if (!match) {
        throw new Error(`Vehicle ${vehicleId} record not found`);
      }
      return {
        success: true,
        data: match,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get<VehicleRecord>(`/api/vehicles/${vehicleId}`);
  }
};
