import { apiClient } from './client';
import { ParkingSlot, SlotStatus, ApiResponse } from '../../types';
import { INITIAL_PARKING_SLOTS } from '../../data/mockData';

let mockSlotsStore: ParkingSlot[] = [...INITIAL_PARKING_SLOTS];

export const parkingApi = {
  async getSlots(zone?: string, status?: string): Promise<ApiResponse<ParkingSlot[]>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 140));
      let filtered = [...mockSlotsStore];
      if (zone && zone !== 'All') {
        filtered = filtered.filter(s => s.zone.toLowerCase().includes(zone.toLowerCase()));
      }
      if (status && status !== 'ALL') {
        filtered = filtered.filter(s => s.status.toLowerCase() === status.toLowerCase());
      }
      return {
        success: true,
        data: filtered,
        timestamp: new Date().toISOString(),
        meta: { total: filtered.length }
      };
    }
    return apiClient.get<ParkingSlot[]>('/api/parking/slots', { zone, status });
  },

  async getSlotById(slotId: string): Promise<ApiResponse<ParkingSlot>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 80));
      const match = mockSlotsStore.find(s => s.id === slotId || s.code === slotId);
      if (!match) {
        throw new Error(`Parking slot ${slotId} not found`);
      }
      return {
        success: true,
        data: match,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get<ParkingSlot>(`/api/parking/slots/${slotId}`);
  },

  async updateSlotStatus(slotId: string, status: SlotStatus): Promise<ApiResponse<ParkingSlot>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 150));
      mockSlotsStore = mockSlotsStore.map(s => (s.id === slotId || s.code === slotId) ? { ...s, status } : s);
      const updated = mockSlotsStore.find(s => s.id === slotId || s.code === slotId)!;
      return {
        success: true,
        data: updated,
        message: `Slot ${updated.code} status updated to ${status.toUpperCase()}`,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.patch<ParkingSlot>(`/api/parking/slots/${slotId}`, { status });
  }
};
