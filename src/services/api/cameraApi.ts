import { apiClient } from './client';
import { CameraFeed, ApiResponse } from '../../types';
import { INITIAL_CAMERAS } from '../../data/mockData';

let mockCamerasStore: CameraFeed[] = [...INITIAL_CAMERAS];

export const cameraApi = {
  async getCameras(): Promise<ApiResponse<CameraFeed[]>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 120));
      return {
        success: true,
        data: [...mockCamerasStore],
        timestamp: new Date().toISOString(),
        meta: { total: mockCamerasStore.length }
      };
    }
    return apiClient.get<CameraFeed[]>('/api/cameras');
  },

  async getCameraById(cameraId: string): Promise<ApiResponse<CameraFeed>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 80));
      const match = mockCamerasStore.find(c => c.id === cameraId || c.code === cameraId);
      if (!match) {
        throw new Error(`Camera ${cameraId} not found`);
      }
      return {
        success: true,
        data: match,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get<CameraFeed>(`/api/cameras/${cameraId}`);
  },

  async restartCamera(cameraId: string): Promise<ApiResponse<{ status: string; latencyMs: number }>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 600));
      return {
        success: true,
        data: { status: 'online', latencyMs: 16 },
        message: `Camera ${cameraId} reboot sequence completed. RTSP feed healthy.`,
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.post<{ status: string; latencyMs: number }>(`/api/cameras/${cameraId}/restart`);
  },

  async addCamera(cameraData: Partial<CameraFeed>): Promise<ApiResponse<CameraFeed>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 250));
      const newCam: CameraFeed = {
        id: `cam-${Date.now()}`,
        code: cameraData.code || `C-0${mockCamerasStore.length + 1}`,
        name: cameraData.name || 'New Surveillance Stream',
        location: cameraData.location || 'Sector 14 — Automated Edge Point',
        zone: cameraData.zone || 'Zone A',
        status: 'online',
        resolution: cameraData.resolution || '4K Ultra HD',
        fps: 30,
        bitrate: '6.5 Mbps',
        latencyMs: 18,
        aiModel: cameraData.aiModel || 'YOLOv11x-Urban-Park',
        vehiclesDetected: 2,
        occupancyPercent: 45,
        rtspUrl: cameraData.rtspUrl || 'rtsp://edge-ai-node.smartpark.city/live',
        isAiEnabled: true,
        activeDetections: [],
        lastHeartbeatSeconds: 1,
      };
      mockCamerasStore.push(newCam);
      return {
        success: true,
        data: newCam,
        message: 'Camera stream initialized and registered on edge AI mesh.',
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.post<CameraFeed>('/api/cameras', cameraData);
  }
};
