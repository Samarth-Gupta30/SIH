export type ServiceStatus = 'ONLINE' | 'DEGRADED' | 'OFFLINE' | 'CONNECTING';

export interface ServiceHealthItem {
  id: string;
  name: string;
  category: 'api' | 'ai' | 'database' | 'hardware' | 'network';
  status: ServiceStatus;
  latencyMs: number;
  uptimePct: number;
  details: string;
  lastChecked: string;
}

export interface SystemHealthSummary {
  overallHealth: 'OPTIMAL' | 'DEGRADED' | 'CRITICAL';
  activeServicesCount: number;
  totalServicesCount: number;
  aiInferenceEngine: {
    model: string;
    fps: number;
    precision: string;
    gpuUtilizationPct: number;
    vramUsedMb: number;
    totalVramMb: number;
  };
  databasePool: {
    activeConnections: number;
    maxConnections: number;
    queryLatencyMs: number;
  };
  services: ServiceHealthItem[];
}
