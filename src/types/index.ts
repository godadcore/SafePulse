export type UserRole = 'caregiver' | 'operator' | 'admin';

export type AlertType = 'fall' | 'sos' | 'low_battery' | 'stale_heartbeat';

export type AlertStatus = 'active' | 'escalating' | 'acknowledged' | 'resolved' | 'cancelled';

export type DevicePowerState = 'on' | 'off' | 'charging';

export type DeviceConnectivity = 'connected' | 'connecting' | 'disconnected';
export type DeviceConnectionType = 'bluetooth' | 'wifi' | 'offline';

export interface LocationData {
  latitude: number;
  longitude: number;
  address: string;
  timestamp: string;
  accuracyMeters: number;
}

export interface EmergencyContact {
  id: string;
  priority: number; // 1, 2, 3...
  name: string;
  phone: string;
  relationship: string;
  notes?: string;
  isArcEscalation?: boolean;
}

export interface ContactAttempt {
  id: string;
  contactId: string;
  contactName: string;
  phone: string;
  timestamp: string;
  status: 'calling' | 'no_answer' | 'acknowledged' | 'rejected';
  responseDurationSeconds?: number;
}

export interface IncidentAlert {
  id: string;
  deviceId: string;
  customerName: string;
  wearerName: string;
  type: AlertType;
  status: AlertStatus;
  triggeredAt: string;
  resolvedAt?: string;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  location: LocationData;
  contactAttempts: ContactAttempt[];
  notes: string[];
  currentEscalationStep: number; // 1, 2, 3 (ARC)
}

export interface ControlEvent {
  id: string;
  type: 'sos' | 'fall' | 'low_battery' | 'device_offline' | 'device_online' | 'gps_update' | 'resolved';
  title: string;
  detail: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
  source: 'device' | 'control' | 'caregiver' | 'operator';
}

export interface DeviceTelemetry {
  id: string;
  serialNumber: string;
  wearerName: string;
  customerName: string;
  powerState: DevicePowerState;
  batteryLevelPercentage: number;
  connectivity: DeviceConnectivity;
  activeConnectionType: DeviceConnectionType;
  signalStrengthDbm: number;
  lastHeartbeat: string;
  firmwareVersion: string;
  simId: string;
  location: LocationData;
}

export interface CustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  accessCode: string;
  wearerName: string;
  deviceId: string | null;
  simId: string | null;
  onboardingStatus: 'not_started' | 'in_progress' | 'complete';
  onboardingSteps: {
    deviceAssigned: boolean;
    simAssigned: boolean;
    contactsAdded: boolean;
    testAlertConfirmed: boolean;
    operatorVerified: boolean;
    goLive: boolean;
  };
  billingStatus: 'paid' | 'pending' | 'failed' | 'suspended';
  lastBillingDate: string;
  monthlyFeeUsd: number;
  goLiveDate: string | null;
  activeAlertCount: number;
  invoiceId?: string | null;
  accountClaimedBy?: string | null;
  accountClaimReason?: string | null;
  accountClaimedAt?: string | null;
}
