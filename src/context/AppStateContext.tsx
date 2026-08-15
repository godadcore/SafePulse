import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole, DeviceTelemetry, EmergencyContact, IncidentAlert, CustomerRecord, AlertType, ControlEvent } from '../types';
import { MOCK_DEVICE, MOCK_CONTACTS, INITIAL_ALERTS, MOCK_CUSTOMERS } from '../data/mockData';

interface AppStateContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  isCaregiverAuthenticated: boolean;
  activeCustomerId: string | null;
  activeCustomer: CustomerRecord | null;
  device: DeviceTelemetry;
  setDevice: React.Dispatch<React.SetStateAction<DeviceTelemetry>>;
  contacts: EmergencyContact[];
  setContacts: React.Dispatch<React.SetStateAction<EmergencyContact[]>>;
  alerts: IncidentAlert[];
  setAlerts: React.Dispatch<React.SetStateAction<IncidentAlert[]>>;
  customers: CustomerRecord[];
  setCustomers: React.Dispatch<React.SetStateAction<CustomerRecord[]>>;
  activeEmergency: IncidentAlert | null;
  controlEvents: ControlEvent[];
  triggerEmergency: (type: AlertType) => void;
  simulateControlEvent: (type: ControlEvent['type'], overrides?: Partial<Pick<ControlEvent, 'title' | 'detail' | 'severity' | 'source'>>) => void;
  acknowledgeEmergency: (alertId: string, responderName: string) => void;
  resolveEmergency: (alertId: string, note?: string) => void;
  cancelFalseAlarm: (alertId: string) => void;
  reorderContacts: (newContacts: EmergencyContact[]) => void;
  addContact: (contact: Omit<EmergencyContact, 'id' | 'priority'>) => void;
  deleteContact: (id: string) => void;
  updateOnboardingStep: (customerId: string, step: keyof CustomerRecord['onboardingSteps'], value: boolean) => void;
  retryBilling: (customerId: string) => void;
  openInvoice: (customerId: string) => void;
  claimCustomerAccount: (customerId: string, claimedBy: string, reason: string) => void;
  signInCaregiverWithCode: (accessCode: string) => { ok: boolean; message: string };
  signOutCaregiver: () => void;
  resetDemoData: () => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('caregiver');
  const [device, setDevice] = useState<DeviceTelemetry>(MOCK_DEVICE);
  const [contacts, setContacts] = useState<EmergencyContact[]>(MOCK_CONTACTS);
  const [alerts, setAlerts] = useState<IncidentAlert[]>(INITIAL_ALERTS);
  const [customers, setCustomers] = useState<CustomerRecord[]>(MOCK_CUSTOMERS);
  const [activeCustomerId, setActiveCustomerId] = useState<string | null>(MOCK_CUSTOMERS[0]?.id || null);
  const [isCaregiverAuthenticated, setIsCaregiverAuthenticated] = useState(false);
  const [controlEvents, setControlEvents] = useState<ControlEvent[]>([
    {
      id: 'evt-1',
      type: 'gps_update',
      title: 'GPS ping received',
      detail: 'Device SP-DEV-8842 reported location update from Victoria Island.',
      timestamp: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
      severity: 'info',
      source: 'device'
    }
  ]);

  // Derived active emergency
  const activeEmergency = alerts.find(a => a.status === 'active' || a.status === 'escalating') || null;
  const activeCustomer = customers.find((customer) => customer.id === activeCustomerId) || null;

  // Real-time escalation simulator timer for active emergency
  useEffect(() => {
    if (!activeEmergency) return;

    // Simulate contact attempts stepping automatically if unanswered
    const interval = setInterval(() => {
      setAlerts(prev => prev.map(a => {
        if (a.id !== activeEmergency.id) return a;
        if (a.status === 'acknowledged' || a.status === 'resolved' || a.status === 'cancelled') return a;

        const currentStep = a.currentEscalationStep;
        if (currentStep >= 3) return a; // Reached ARC

        const nextStep = currentStep + 1;
        const targetContact = contacts.find(c => c.priority === nextStep);

        const newAttempt = {
          id: `ca-${Date.now()}`,
          contactId: targetContact ? targetContact.id : 'c-arc',
          contactName: targetContact ? targetContact.name : 'SafePulse ARC Control Room',
          phone: targetContact ? targetContact.phone : '+44 800 999 0199',
          timestamp: new Date().toISOString(),
          status: 'no_answer' as const
        };

        return {
          ...a,
          status: 'escalating' as const,
          currentEscalationStep: nextStep,
          contactAttempts: [...a.contactAttempts, newAttempt]
        };
      }));
    }, 12000); // Step every 12s in simulation mode

    return () => clearInterval(interval);
  }, [activeEmergency, contacts]);

  const triggerEmergency = (type: AlertType) => {
    const controlType: ControlEvent['type'] = type === 'fall' || type === 'sos' ? type : 'resolved';
    const newAlert: IncidentAlert = {
      id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
      deviceId: device.id,
      customerName: device.customerName,
      wearerName: device.wearerName,
      type,
      status: 'active',
      triggeredAt: new Date().toISOString(),
      location: { ...device.location, timestamp: new Date().toISOString() },
      contactAttempts: [
        {
          id: `ca-${Date.now()}`,
          contactId: contacts[0]?.id || 'c1',
          contactName: contacts[0]?.name || 'Sarah Chen',
          phone: contacts[0]?.phone || '+44 7700 900123',
          timestamp: new Date().toISOString(),
          status: 'calling'
        }
      ],
      notes: [`${type.toUpperCase()} trigger detected from physical wearable unit ${device.serialNumber}. Escalation sequence initiated.`],
      currentEscalationStep: 1
    };

    setAlerts(prev => [newAlert, ...prev]);
    setControlEvents(prev => [{
      id: `evt-${Date.now()}`,
      type: controlType,
      title: `${type.toUpperCase()} event received`,
      detail: `${device.wearerName} triggered a ${type} alert on ${device.serialNumber}.`,
      timestamp: new Date().toISOString(),
      severity: 'critical',
      source: 'device'
    }, {
      id: `evt-${Date.now() + 1}`,
      type: 'gps_update',
      title: 'ARC dispatch queued',
      detail: `${device.wearerName}'s emergency is now visible in the ARC console and awaiting operator response.`,
      timestamp: new Date().toISOString(),
      severity: 'critical',
      source: 'control'
    }, ...prev]);
  };

  const simulateControlEvent = (type: ControlEvent['type'], overrides?: Partial<Pick<ControlEvent, 'title' | 'detail' | 'severity' | 'source'>>) => {
    const normalized = type.replace('_', ' ');
    setControlEvents(prev => [{
      id: `evt-${Date.now()}`,
      type,
      title: overrides?.title || `${normalized} event`,
      detail: overrides?.detail || `Simulated ${normalized} event recorded by the control layer.`,
      timestamp: new Date().toISOString(),
      severity: overrides?.severity || (type === 'resolved' ? 'info' : type === 'low_battery' || type === 'gps_update' ? 'warning' : 'critical'),
      source: overrides?.source || 'control'
    }, ...prev].slice(0, 20));
  };

  const acknowledgeEmergency = (alertId: string, responderName: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id !== alertId) return a;
      return {
        ...a,
        status: 'acknowledged',
        acknowledgedBy: responderName,
        acknowledgedAt: new Date().toISOString(),
        contactAttempts: a.contactAttempts.map((ca, idx) => 
          idx === a.contactAttempts.length - 1
            ? { ...ca, status: 'acknowledged', responseDurationSeconds: 12 }
            : ca
        ),
        notes: [...a.notes, `Alert acknowledged by ${responderName}. Response team coordinating.`]
      };
    }));
  };

  const resolveEmergency = (alertId: string, note?: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id !== alertId) return a;
      return {
        ...a,
        status: 'resolved',
        resolvedAt: new Date().toISOString(),
        notes: note ? [...a.notes, `Resolution note: ${note}`] : a.notes
      };
    }));
  };

  const cancelFalseAlarm = (alertId: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id !== alertId) return a;
      return {
        ...a,
        status: 'cancelled',
        resolvedAt: new Date().toISOString(),
        notes: [...a.notes, 'Cancelled by user as false alarm. Device confirmed safe.']
      };
    }));
  };

  const reorderContacts = (newContacts: EmergencyContact[]) => {
    const reordered = newContacts.map((c, idx) => ({
      ...c,
      priority: c.isArcEscalation ? 4 : idx + 1
    }));
    setContacts(reordered);
  };

  const addContact = (contactData: Omit<EmergencyContact, 'id' | 'priority'>) => {
    const nextPriority = contacts.filter(c => !c.isArcEscalation).length + 1;
    const newContact: EmergencyContact = {
      ...contactData,
      id: `c-${Date.now()}`,
      priority: nextPriority
    };
    // Keep ARC escalation at the very end
    const arcContact = contacts.find(c => c.isArcEscalation);
    const nonArc = contacts.filter(c => !c.isArcEscalation);
    const updatedList = [...nonArc, newContact];
    if (arcContact) updatedList.push(arcContact);

    setContacts(updatedList.map((c, i) => ({ ...c, priority: c.isArcEscalation ? 4 : i + 1 })));
  };

  const deleteContact = (id: string) => {
    const filtered = contacts.filter(c => c.id !== id);
    setContacts(filtered.map((c, i) => ({ ...c, priority: c.isArcEscalation ? 4 : i + 1 })));
  };

  const updateOnboardingStep = (customerId: string, step: keyof CustomerRecord['onboardingSteps'], value: boolean) => {
    setCustomers(prev => prev.map(c => {
      if (c.id !== customerId) return c;
      const updatedSteps = { ...c.onboardingSteps, [step]: value };
      const allDone = Object.values(updatedSteps).every(Boolean);
      return {
        ...c,
        onboardingSteps: updatedSteps,
        onboardingStatus: allDone ? 'complete' : 'in_progress',
        goLiveDate: step === 'goLive' && value ? new Date().toISOString().split('T')[0] : c.goLiveDate
      };
    }));
  };

  const retryBilling = (customerId: string) => {
    setCustomers(prev => prev.map(c => {
      if (c.id !== customerId) return c;
      return {
        ...c,
        billingStatus: 'paid',
        lastBillingDate: new Date().toISOString().split('T')[0]
      };
    }));
  };

  const openInvoice = (customerId: string) => {
    setControlEvents(prev => [{
      id: `evt-${Date.now()}`,
      type: 'resolved' as const,
      title: 'Invoice opened',
      detail: `Invoice record opened for customer ${customerId}.`,
      timestamp: new Date().toISOString(),
      severity: 'info' as const,
      source: 'control' as const
    }, ...prev].slice(0, 20));
  };

  const claimCustomerAccount = (customerId: string, claimedBy: string, reason: string) => {
    setCustomers(prev => prev.map(c => {
      if (c.id !== customerId) return c;
      return {
        ...c,
        accountClaimedBy: claimedBy,
        accountClaimReason: reason,
        accountClaimedAt: new Date().toISOString()
      };
    }));
    setControlEvents(prev => [{
      id: `evt-${Date.now()}`,
      type: 'resolved' as const,
      title: 'Account claimed',
      detail: `${claimedBy} claimed ${customerId}. Reason: ${reason}`,
      timestamp: new Date().toISOString(),
      severity: 'warning' as const,
      source: 'control' as const
    }, ...prev].slice(0, 20));
  };

  const signInCaregiverWithCode = (accessCode: string) => {
    const normalized = accessCode.trim().toUpperCase();
    const matchedCustomer = customers.find((customer) => customer.accessCode.toUpperCase() === normalized);

    if (!matchedCustomer) {
      return {
        ok: false,
        message: 'Invalid onboarding code. Please scan the key card or enter the login code again.',
      };
    }

    setActiveCustomerId(matchedCustomer.id);
    setIsCaregiverAuthenticated(true);

    return {
      ok: true,
      message: `${matchedCustomer.name} unlocked successfully.`,
    };
  };

  const signOutCaregiver = () => {
    setIsCaregiverAuthenticated(false);
  };

  const resetDemoData = () => {
    setDevice(MOCK_DEVICE);
    setContacts(MOCK_CONTACTS);
    setAlerts(INITIAL_ALERTS);
    setCustomers(MOCK_CUSTOMERS);
    setControlEvents([
      {
        id: 'evt-1',
        type: 'gps_update',
        title: 'GPS ping received',
        detail: 'Device SP-DEV-8842 reported location update from Victoria Island.',
        timestamp: new Date(Date.now() - 6 * 60 * 1000).toISOString(),
        severity: 'info',
        source: 'device'
      }
    ]);
  };

  return (
    <AppStateContext.Provider
      value={{
        role,
        setRole,
        isCaregiverAuthenticated,
        activeCustomerId,
        activeCustomer,
        device,
        setDevice,
        contacts,
        setContacts,
        alerts,
        setAlerts,
        customers,
        setCustomers,
        activeEmergency,
        controlEvents,
        triggerEmergency,
        simulateControlEvent,
        acknowledgeEmergency,
        resolveEmergency,
        cancelFalseAlarm,
        reorderContacts,
        addContact,
        deleteContact,
        updateOnboardingStep,
        retryBilling,
        openInvoice,
        claimCustomerAccount,
        signInCaregiverWithCode,
        signOutCaregiver,
        resetDemoData
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within an AppStateProvider');
  return context;
};
