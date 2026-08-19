export * from './auth';
export * from './system';
export * from './events';
export * from './api';

export type SlotStatus = 'available' | 'occupied' | 'reserved' | 'selected' | 'maintenance';
export type VehicleType = 'car' | 'suv' | 'motorcycle' | 'truck' | 'ev' | 'bus';
export type ViolationStatus = 'Needs Verification' | 'Verified' | 'Dismissed';
export type ViolationType = 
  | 'No Parking' 
  | 'Overstay' 
  | 'Double Parking' 
  | 'Wrong Zone' 
  | 'Blocked Emergency Lane' 
  | 'EV Stall Abuse';

export interface ParkingSlot {
  id: string;
  code: string;
  zone: string;
  type: 'standard' | 'compact' | 'handicap' | 'ev';
  status: SlotStatus;
  vehiclePlate?: string;
  vehicleType?: VehicleType;
  parkedSince?: string;
  entryTimestamp?: number;
  durationFormatted?: string;
  tariffPerHour: number;
  evChargingStatus?: 'idle' | 'charging' | 'full';
  evBatteryLevel?: number;
  coordinates: {
    row: number;
    col: number;
    rotation?: number;
  };
}

export interface BoundingBox {
  id: string;
  trackId: number;
  vehicleType: VehicleType;
  plateNumber: string;
  confidence: number;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  w: number; // percentage 0-100
  h: number; // percentage 0-100
  speedKmh?: number;
  state: 'parked' | 'moving' | 'violating';
}

export interface CameraFeed {
  id: string;
  code: string;
  name: string;
  location: string;
  zone: string;
  status: 'online' | 'warning' | 'offline';
  resolution: string;
  fps: number;
  bitrate: string;
  latencyMs: number;
  aiModel: string;
  vehiclesDetected: number;
  occupancyPercent: number;
  rtspUrl: string;
  isAiEnabled: boolean;
  activeDetections: BoundingBox[];
  lastHeartbeatSeconds?: number;
}

export interface Violation {
  id: string;
  code: string;
  vehiclePlate: string;
  vehicleType: VehicleType;
  type: ViolationType;
  time: string;
  timestamp: number;
  camera: string;
  location: string;
  zone: string;
  status: ViolationStatus;
  confidence: number;
  durationMinutes: number;
  fineEstimate: number;
  evidenceSnapshot: string;
  plateCropUrl?: string;
  operatorNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface ActivityEvent {
  id: string;
  timestamp: string;
  type: 'entry' | 'exit' | 'parked' | 'violation' | 'payment' | 'ev_charging';
  vehiclePlate: string;
  vehicleType: VehicleType;
  slotCode?: string;
  zone: string;
  message: string;
  amount?: number;
  severity: 'info' | 'success' | 'warning' | 'danger';
}

export interface ParkingSession {
  id: string;
  plateNumber: string;
  vehicleType: VehicleType;
  zone: string;
  slot: string;
  entryTime: string;
  exitTime?: string;
  duration: string;
  status: 'PARKED' | 'COMPLETED' | 'OVERSTAY';
  amount: number;
  paymentStatus: 'PAID' | 'PENDING' | 'OVERDUE';
}

export interface SystemStats {
  currentlyParked: number;
  availableSpaces: number;
  totalSpaces: number;
  todayRevenue: number;
  activeViolations: number;
  occupancyRate: number;
  systemHealth: 'OPTIMAL' | 'DEGRADED' | 'OFFLINE';
  activeCameras: number;
  totalCameras: number;
  aiInferenceFps: number;
  averageTurnaroundMin: number;
}

export interface AnalyticsData {
  hourlyOccupancy: { hour: string; occupied: number; capacity: number }[];
  dailyRevenue: { day: string; amount: number; target: number }[];
  vehicleTraffic: { hour: string; entries: number; exits: number }[];
  violationsByType: { type: ViolationType; count: number; color: string }[];
  zoneUtilization: { zone: string; occupied: number; total: number; percentage: number }[];
  zoneComparison: {
    zone: string;
    occupancyPct: number;
    hourlyTraffic: number;
    revenueToday: number;
    violationCount: number;
    avgDwellMin: number;
  }[];
}

export interface VehicleRecord {
  id: string;
  plateNumber: string;
  vehicleType: VehicleType;
  makeModel: string;
  color: string;
  firstDetected: string;
  currentSlot?: string;
  currentZone?: string;
  entryTime: string;
  exitTime?: string;
  duration: string;
  status: 'PARKED' | 'COMPLETED' | 'OVERSTAY' | 'FLAGGED';
  totalVisits: number;
  fastagTagId: string;
  parkingHistory: {
    id: string;
    date: string;
    slot: string;
    zone: string;
    duration: string;
    fee: number;
    status: string;
  }[];
  violationHistory: {
    id: string;
    code: string;
    type: string;
    date: string;
    camera: string;
    fine: number;
    status: ViolationStatus;
  }[];
}

export interface EvidenceRecord {
  id: string;
  code: string;
  vehiclePlate: string;
  vehicleType: VehicleType;
  violationType: ViolationType;
  camera: string;
  location: string;
  zone: string;
  timestamp: string;
  status: ViolationStatus;
  confidence: number;
  imageSnapshot: string;
  plateCrop: string;
  sha256Hash: string;
  fileSizeBytes: string;
}

export interface TransactionRecord {
  id: string;
  txnId: string;
  vehiclePlate: string;
  vehicleType: VehicleType;
  zone: string;
  slot: string;
  entryTime: string;
  exitTime?: string;
  duration: string;
  baseAmount: number;
  surgeAmount: number;
  totalAmount: number;
  paymentMethod: 'FASTag' | 'UPI' | 'Card' | 'Transit Pass';
  paymentStatus: 'PAID' | 'PENDING' | 'FAILED';
  timestamp: string;
}

export interface SmartAlert {
  id: string;
  type: 'system' | 'parking' | 'warning' | 'violation';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  linkView?: ActiveView;
  linkTargetId?: string;
}

export type ActiveView = 
  | 'dashboard' 
  | 'monitoring' 
  | 'parking' 
  | 'vehicles' 
  | 'violations' 
  | 'billing' 
  | 'analytics' 
  | 'cameras' 
  | 'evidence' 
  | 'settings';
