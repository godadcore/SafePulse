import { DeviceTelemetry, EmergencyContact, IncidentAlert, CustomerRecord } from '../types';

export const MOCK_DEVICE: DeviceTelemetry = {
  id: 'SP-DEV-8842',
  serialNumber: 'SP-8842-9901-NG',
  wearerName: 'Mama Ngozi Okafor',
  customerName: 'Emmanuel Okafor',
  powerState: 'on',
  batteryLevelPercentage: 82,
  connectivity: 'connected',
  activeConnectionType: 'bluetooth',
  signalStrengthDbm: -65,
  lastHeartbeat: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
  firmwareVersion: 'v2.4.12-ng',
  simId: 'SIM-90821-NG',
  location: {
    latitude: 6.4281,
    longitude: 3.4219,
    address: '14 Saka Tinubu Street, Victoria Island, Lagos',
    timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    accuracyMeters: 4
  }
};

export const MOCK_CONTACTS: EmergencyContact[] = [
  {
    id: 'c1',
    priority: 1,
    name: 'Chinedu Okafor',
    phone: '+234 803 123 4567',
    relationship: 'Son (Primary Caregiver)'
  },
  {
    id: 'c2',
    priority: 2,
    name: 'Amaka Okafor',
    phone: '+234 802 987 6543',
    relationship: 'Daughter'
  },
  {
    id: 'c3',
    priority: 3,
    name: 'Dr. Tunde Adeyemi',
    phone: '+234 815 555 0192',
    relationship: 'Family Doctor'
  },
  {
    id: 'c-arc',
    priority: 4,
    name: 'SafePulse Emergency Response',
    phone: '+234 800 723 3785',
    relationship: 'ARC Operator (24/7 Monitoring Center)',
    isArcEscalation: true
  }
];

export const INITIAL_ALERTS: IncidentAlert[] = [
  {
    id: 'ALT-8891',
    deviceId: 'SP-DEV-8842',
    customerName: 'Emmanuel Okafor',
    wearerName: 'Mama Ngozi Okafor',
    type: 'fall',
    status: 'resolved',
    triggeredAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 2.8 * 3600 * 1000).toISOString(),
    acknowledgedBy: 'Chinedu Okafor',
    acknowledgedAt: new Date(Date.now() - 2.9 * 3600 * 1000).toISOString(),
    location: {
      latitude: 6.4281,
      longitude: 3.4219,
      address: '14 Saka Tinubu Street, Victoria Island, Lagos',
      timestamp: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
      accuracyMeters: 5
    },
    contactAttempts: [
      {
        id: 'ca-1',
        contactId: 'c1',
        contactName: 'Chinedu Okafor',
        phone: '+234 803 123 4567',
        timestamp: new Date(Date.now() - 3 * 3600 * 1000 + 4 * 1000).toISOString(),
        status: 'acknowledged',
        responseDurationSeconds: 12
      }
    ],
    notes: [
      'Chinedu checked on Mama Ngozi in the living room.',
      'Slipped slightly off footstool. Unhurt and resting comfortably.'
    ],
    currentEscalationStep: 1
  },
  {
    id: 'ALT-7712',
    deviceId: 'SP-DEV-8842',
    customerName: 'Emmanuel Okafor',
    wearerName: 'Mama Ngozi Okafor',
    type: 'sos',
    status: 'resolved',
    triggeredAt: new Date(Date.now() - 52 * 3600 * 1000).toISOString(),
    resolvedAt: new Date(Date.now() - 51.7 * 3600 * 1000).toISOString(),
    acknowledgedBy: 'Amaka Okafor',
    acknowledgedAt: new Date(Date.now() - 51.9 * 3600 * 1000).toISOString(),
    location: {
      latitude: 6.4312,
      longitude: 3.4155,
      address: 'Ahmadu Bello Way, Victoria Island, Lagos',
      timestamp: new Date(Date.now() - 52 * 3600 * 1000).toISOString(),
      accuracyMeters: 6
    },
    contactAttempts: [
      {
        id: 'ca-2',
        contactId: 'c1',
        contactName: 'Chinedu Okafor',
        phone: '+234 803 123 4567',
        timestamp: new Date(Date.now() - 52 * 3600 * 1000 + 3 * 1000).toISOString(),
        status: 'no_answer'
      },
      {
        id: 'ca-3',
        contactId: 'c2',
        contactName: 'Amaka Okafor',
        phone: '+234 802 987 6543',
        timestamp: new Date(Date.now() - 52 * 3600 * 1000 + 25 * 1000).toISOString(),
        status: 'acknowledged',
        responseDurationSeconds: 15
      }
    ],
    notes: ['Accidental button press while placing pendant in handbag.'],
    currentEscalationStep: 2
  }
];

export const MOCK_CUSTOMERS: CustomerRecord[] = [
  {
    id: 'CUST-NG01',
    name: 'Emmanuel Okafor',
    email: 'emmanuel.okafor@example.ng',
    phone: '+234 803 123 4567',
    accessCode: 'SAFE-8842',
    wearerName: 'Mama Ngozi Okafor',
    deviceId: 'SP-DEV-8842',
    simId: 'SIM-90821-NG',
    onboardingStatus: 'complete',
    onboardingSteps: {
      deviceAssigned: true,
      simAssigned: true,
      contactsAdded: true,
      testAlertConfirmed: true,
      operatorVerified: true,
      goLive: true
    },
    billingStatus: 'paid',
    lastBillingDate: '2026-08-01',
    monthlyFeeUsd: 15000,
    goLiveDate: '2026-01-15',
    activeAlertCount: 0,
    invoiceId: 'INV-250801-001',
    accountClaimedBy: null,
    accountClaimReason: null,
    accountClaimedAt: null
  },
  {
    id: 'CUST-NG02',
    name: 'Babajide Adeleke',
    email: 'b.adeleke@example.ng',
    phone: '+234 805 777 8899',
    accessCode: 'SAFE-9104',
    wearerName: 'Chief Olusegun Adeleke',
    deviceId: 'SP-DEV-9104',
    simId: 'SIM-91041-GLO-NG',
    onboardingStatus: 'complete',
    onboardingSteps: {
      deviceAssigned: true,
      simAssigned: true,
      contactsAdded: true,
      testAlertConfirmed: true,
      operatorVerified: true,
      goLive: true
    },
    billingStatus: 'paid',
    lastBillingDate: '2026-08-10',
    monthlyFeeUsd: 15000,
    goLiveDate: '2026-03-22',
    activeAlertCount: 0,
    invoiceId: 'INV-250810-002',
    accountClaimedBy: null,
    accountClaimReason: null,
    accountClaimedAt: null
  },
  {
    id: 'CUST-NG03',
    name: 'Kemi Balogun',
    email: 'kemi.balogun@example.ng',
    phone: '+234 812 444 3322',
    accessCode: 'SAFE-7721',
    wearerName: 'Mrs. Folake Balogun',
    deviceId: 'SP-DEV-7721',
    simId: 'SIM-77219-AIRTEL-NG',
    onboardingStatus: 'complete',
    onboardingSteps: {
      deviceAssigned: true,
      simAssigned: true,
      contactsAdded: true,
      testAlertConfirmed: true,
      operatorVerified: true,
      goLive: true
    },
    billingStatus: 'paid',
    lastBillingDate: '2026-08-05',
    monthlyFeeUsd: 5000,
    goLiveDate: '2025-11-20',
    activeAlertCount: 0,
    invoiceId: 'INV-250805-003',
    accountClaimedBy: null,
    accountClaimReason: null,
    accountClaimedAt: null
  },
  {
    id: 'CUST-NG04',
    name: 'Oluwaseun Alabi',
    email: 'seun.alabi@example.ng',
    phone: '+234 809 111 2233',
    accessCode: 'SAFE-6612',
    wearerName: 'Self (Field Supervisor)',
    deviceId: 'SP-DEV-6612',
    simId: 'SIM-66120-9MOBILE-NG',
    onboardingStatus: 'not_started',
    onboardingSteps: {
      deviceAssigned: false,
      simAssigned: false,
      contactsAdded: false,
      testAlertConfirmed: false,
      operatorVerified: false,
      goLive: false
    },
    billingStatus: 'pending',
    lastBillingDate: '2026-08-14',
    monthlyFeeUsd: 15000,
    goLiveDate: null,
    activeAlertCount: 0,
    invoiceId: 'INV-250814-004',
    accountClaimedBy: null,
    accountClaimReason: null,
    accountClaimedAt: null
  }
];
