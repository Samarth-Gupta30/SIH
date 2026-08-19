import { 
  RealtimeEvent, 
  RealtimeEventType, 
  RealtimeEventHandler, 
  VehicleEnteredPayload, 
  VehicleExitedPayload, 
  ViolationCreatedPayload, 
  ParkingUpdatedPayload, 
  CameraStatusChangedPayload 
} from '../../types/events';
import { ENV_CONFIG } from '../../config/env';

export class RealtimeEventBus {
  private listeners: Map<RealtimeEventType, Set<RealtimeEventHandler>> = new Map();
  private ws: WebSocket | null = null;
  private isConnected: boolean = false;
  private reconnectTimer: any = null;

  constructor() {
    if (!ENV_CONFIG.useMockApi && typeof window !== 'undefined') {
      this.connectWebSocket();
    }
  }

  on<T = any>(eventType: RealtimeEventType, handler: RealtimeEventHandler<T>): () => void {
    if (!this.listeners.has(eventType)) {
      this.listeners.set(eventType, new Set());
    }
    this.listeners.get(eventType)!.add(handler);

    return () => {
      this.off(eventType, handler);
    };
  }

  off<T = any>(eventType: RealtimeEventType, handler: RealtimeEventHandler<T>): void {
    const handlers = this.listeners.get(eventType);
    if (handlers) {
      handlers.delete(handler);
      if (handlers.size === 0) {
        this.listeners.delete(eventType);
      }
    }
  }

  emit<T = any>(eventType: RealtimeEventType, payload: T): void {
    const event: RealtimeEvent<T> = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      type: eventType,
      payload,
      timestamp: Date.now(),
    };

    const handlers = this.listeners.get(eventType);
    if (handlers) {
      handlers.forEach(handler => {
        try {
          handler(event);
        } catch (err) {
          console.error(`[EventBus] Error handling event ${eventType}:`, err);
        }
      });
    }
  }

  private connectWebSocket(): void {
    try {
      this.ws = new WebSocket(ENV_CONFIG.wsUrl);

      this.ws.onopen = () => {
        this.isConnected = true;
        console.log('[Realtime] Connected to WebSocket backend server');
      };

      this.ws.onmessage = (event) => {
        try {
          const data: RealtimeEvent = JSON.parse(event.data);
          if (data && data.type) {
            this.emit(data.type, data.payload);
          }
        } catch (err) {
          console.error('[Realtime] Failed to parse WebSocket frame:', err);
        }
      };

      this.ws.onclose = () => {
        this.isConnected = false;
        clearTimeout(this.reconnectTimer);
        this.reconnectTimer = setTimeout(() => this.connectWebSocket(), 5000);
      };

      this.ws.onerror = (err) => {
        console.warn('[Realtime] WebSocket connection error (Fallback to mock simulator mode):', err);
      };
    } catch (e) {
      console.warn('[Realtime] WebSocket initialization skipped in mock mode.');
    }
  }

  get connected(): boolean {
    return this.isConnected || ENV_CONFIG.useMockApi;
  }
}

export const realtimeBus = new RealtimeEventBus();
