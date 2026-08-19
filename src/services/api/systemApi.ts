import { apiClient } from './client';
import { SystemHealthSummary, ApiResponse } from '../../types';

export const systemApi = {
  async getHealthStatus(): Promise<ApiResponse<SystemHealthSummary>> {
    if (apiClient.isMock) {
      await new Promise(r => setTimeout(r, 110));
      return {
        success: true,
        data: {
          overallHealth: 'OPTIMAL',
          activeServicesCount: 5,
          totalServicesCount: 5,
          aiInferenceEngine: {
            model: 'YOLOv11x-Urban-Park-TensorRT-FP16',
            fps: 29.8,
            precision: 'FP16 CUDA',
            gpuUtilizationPct: 68,
            vramUsedMb: 3840,
            totalVramMb: 8192
          },
          databasePool: {
            activeConnections: 12,
            maxConnections: 50,
            queryLatencyMs: 2.4
          },
          services: [
            { id: 'srv-1', name: 'FastAPI Core Gateway', category: 'api', status: 'ONLINE', latencyMs: 14, uptimePct: 99.98, details: 'REST API & Route Router Active', lastChecked: 'Just now' },
            { id: 'srv-2', name: 'Edge AI Inference Node (YOLOv11x)', category: 'ai', status: 'ONLINE', latencyMs: 18, uptimePct: 99.95, details: 'TensorRT Acceleration active (29.8 FPS)', lastChecked: 'Just now' },
            { id: 'srv-3', name: 'ANPR Engine (PaddleOCR v4)', category: 'ai', status: 'ONLINE', latencyMs: 24, uptimePct: 99.92, details: 'Plate character extractor loaded', lastChecked: 'Just now' },
            { id: 'srv-4', name: 'PostgreSQL Relational DB', category: 'database', status: 'ONLINE', latencyMs: 3, uptimePct: 100.0, details: 'Pool size: 12/50 connections', lastChecked: 'Just now' },
            { id: 'srv-5', name: 'WebSocket Event Gateway', category: 'network', status: 'ONLINE', latencyMs: 8, uptimePct: 99.99, details: 'Real-time telemetry bus streaming', lastChecked: 'Just now' },
          ]
        },
        timestamp: new Date().toISOString()
      };
    }
    return apiClient.get('/api/system/health');
  }
};
