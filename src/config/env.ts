export interface AppConfig {
  apiBaseUrl: string;
  useMockApi: boolean;
  enableDemoSimulator: boolean;
  wsUrl: string;
  appEnv: 'development' | 'production' | 'test';
}

export const ENV_CONFIG: AppConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  useMockApi: import.meta.env.VITE_USE_MOCK_API !== 'false',
  enableDemoSimulator: import.meta.env.VITE_ENABLE_DEMO_SIMULATOR !== 'false',
  wsUrl: import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws',
  appEnv: (import.meta.env.VITE_APP_ENV as AppConfig['appEnv']) || 'development',
};
