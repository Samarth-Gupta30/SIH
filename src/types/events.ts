import { VehicleType, SlotStatus, ViolationType, ViolationStatus } from './index';

export type RealtimeEventType = 
  | 'vehicle.detected'
  | 'vehicle.entered'
  | 'vehicle.exited'
  | 'parking.updated'
  | 'camera.statusChanged'
  | 'violation.created'
  | 'violation.updated'
  | 'notification.created'
  | 'system.heartbeat';

export interface VehicleDetectedPayload {
  trackId: number;
  cameraId: string;
  vehicleType: VehicleType;
  plateNumber: string;
  confidence: number;
  bbox: { x: number; y: number; w: number; h: number };
  timestamp: string;
}

export interface VehicleEnteredPayload {
  plateNumber: string;
  vehicleType: VehicleType;
  gateId: string;
  zone: string;
  assignedSlotCode?: string;
  entryTime: string;
}

export interface VehicleExitedPayload {
  plateNumber: string;
  vehicleType: VehicleType;
  gateId: string;
  zone: string;
  slotCode: string;
  duration: string;
  feeAmount: number;
}

export interface ParkingUpdatedPayload {
  slotId: string;
  slotCode: string;
  zone: string;
  status: SlotStatus;
  vehiclePlate?: string;
  duration?: string;
}

export interface CameraStatusChangedPayload {
  cameraId: string;
  cameraCode: string;
  status: 'online' | 'warning' | 'offline';
  fps: number;
  latencyMs: number;
}

export interface ViolationCreatedPayload {
  violationId: string;
  violationCode: string;
  vehiclePlate: string;
  type: ViolationType;
  camera: string;
  zone: string;
  confidence: number;
  timestamp: string;
}

export interface RealtimeEvent<T = any> {
  id: string;
  type: RealtimeEventType;
  payload: T;
  timestamp: number;
}

export type RealtimeEventHandler<T = any> = (event: RealtimeEvent<T>) => void;
