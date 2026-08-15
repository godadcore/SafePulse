import React, { useState, useEffect } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { OverlayProvider } from '../../context/OverlayContext';
import { CaregiverHeader } from './CaregiverHeader';
import { CaregiverSidebar } from './CaregiverSidebar';
import { CaregiverDashboard } from './CaregiverDashboard';
import { ActiveEmergencyScreen } from './ActiveEmergencyScreen';
import { ContactReorderList } from './ContactReorderList';
import { CaregiverDeviceView } from './CaregiverDeviceView';
import { CaregiverSettingsView } from './CaregiverSettingsView';
import { CaregiverSubscriptionView } from './CaregiverSubscriptionView';
import { CaregiverSupportView } from './CaregiverSupportView';
import { CaregiverOnboardingGate } from './CaregiverOnboardingGate';
import { MapContainer } from '../common/MapContainer';
import { IncidentDetailModal } from './IncidentDetailModal';
import { IncomingCallScreen } from './IncomingCallScreen';
import { IncidentAlert } from '../../types';
import { Funnel, WarningCircle, MapPin, Bell, BatteryLow, X } from '@phosphor-icons/react';

export const CaregiverPortal: React.FC = () => {
  const { device, alerts, activeEmergency, contacts, cancelFalseAlarm, isCaregiverAuthenticated } = useAppState();
  const [activeTab, setActiveTab] = useState(activeEmergency ? 'emergency' : 'dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [alertFilter, setAlertFilter] = useState<'all' | 'fall' | 'sos'>('all');
  const [selectedModalAlert, setSelectedModalAlert] = useState<IncidentAlert | null>(null);
  const [elapsedSecs, setElapsedSecs] = useState(0);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission | 'unsupported'>('default');
  const [showLowBattery, setShowLowBattery] = useState(false);
  const [showCriticalBattery, setShowCriticalBattery] = useState(false);
  const [showChargingToast, setShowChargingToast] = useState(false);
  const [batteryNotified, setBatteryNotified] = useState<{low: boolean, critical: boolean}>({ low: false, critical: false });
  const [isCallAnswered, setIsCallAnswered] = useState(false);

  useEffect(() => {
    if ('Notification' in window) setNotificationPermission(Notification.permission);
    else setNotificationPermission('unsupported');
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return;
    if (Notification.permission !== 'default') return;
    const requestPermissionOnInteraction = () => Notification.requestPermission().then((permission) => setNotificationPermission(permission));
    window.addEventListener('pointerdown', requestPermissionOnInteraction, { once: true });
    window.addEventListener('keydown', requestPermissionOnInteraction, { once: true });
    return () => {
      window.removeEventListener('pointerdown', requestPermissionOnInteraction);
      window.removeEventListener('keydown', requestPermissionOnInteraction);
    };
  }, []);

  useEffect(() => {
    if (device.powerState === 'charging' && device.batteryLevelPercentage < 100) {
      setShowChargingToast(true);
      const t = setTimeout(() => setShowChargingToast(false), 5000);
      return () => clearTimeout(t);
    }
  }, [device.powerState, device.batteryLevelPercentage]);

  useEffect(() => {
    if (device.batteryLevelPercentage < 10 && !batteryNotified.critical) {
      setShowCriticalBattery(true);
      setShowLowBattery(false);
      setBatteryNotified((prev) => ({ ...prev, critical: true }));
      if ('vibrate' in navigator) navigator.vibrate([500, 200, 500, 200, 500]);
    } else if (device.batteryLevelPercentage < 20 && device.batteryLevelPercentage >= 10 && !batteryNotified.low) {
      setShowLowBattery(true);
      setBatteryNotified((prev) => ({ ...prev, low: true }));
    } else if (device.batteryLevelPercentage >= 20) {
      setShowLowBattery(false);
      setShowCriticalBattery(false);
      setBatteryNotified({ low: false, critical: false });
    }
  }, [device.batteryLevelPercentage, batteryNotified.low, batteryNotified.critical]);

  useEffect(() => {
    if (!activeEmergency) {
      if (activeTab === 'emergency') setActiveTab('dashboard');
      setIsCallAnswered(false);
      return;
    }
    setActiveTab('emergency');
    const startMs = new Date(activeEmergency.triggeredAt).getTime();
    const interval = setInterval(() => setElapsedSecs(Math.max(0, Math.floor((Date.now() - startMs) / 1000))), 1000);
    return () => clearInterval(interval);
  }, [activeEmergency]);

  const formatElapsed = (sec: number) => `${Math.floor(sec / 60).toString().padStart(2, '0')}:${(sec % 60).toString().padStart(2, '0')}`;

  if (!isCaregiverAuthenticated) {
    return (
      <OverlayProvider>
        <div className="caregiver-portal-root" style={{ minHeight: '100vh' }}>
          <CaregiverOnboardingGate />
        </div>
      </OverlayProvider>
    );
  }

  return (
    <OverlayProvider>
      <div className="caregiver-portal-root" style={{ minHeight: '100vh', backgroundColor: '#F8F9FA', position: 'relative' }}>
        {activeEmergency && !isCallAnswered && activeEmergency.status !== 'resolved' && (
          <IncomingCallScreen
            contacts={contacts}
            onAnswered={() => setIsCallAnswered(true)}
            onFalseAlarm={() => {
              cancelFalseAlarm(activeEmergency.id);
              setIsCallAnswered(true);
            }}
            onRespondInstead={() => setIsCallAnswered(true)}
          />
        )}

        {showChargingToast && (
          <div style={{ position: 'fixed', bottom: '24px', left: '50%', transform: 'translateX(-50%)', background: '#ECFDF5', color: '#059669', padding: '12px 24px', borderRadius: '9999px', fontWeight: 600, fontSize: '14px', zIndex: 9999 }}>
            Device is now charging.
          </div>
        )}

        <CaregiverHeader
          elapsedTime={formatElapsed(elapsedSecs)}
          onNavigateTab={(tab) => {
            setActiveTab(tab);
            setIsSidebarOpen(false);
          }}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />

        <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)', marginTop: '64px' }}>
          <CaregiverSidebar
            activeTab={activeTab}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              setIsSidebarOpen(false);
            }}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <main className="cg-content-main" style={{ marginLeft: '240px', flex: 1, padding: '32px 40px', backgroundColor: '#F8F9FA', minHeight: 'calc(100vh - 64px)', maxWidth: '1600px' }}>
            {(showLowBattery || showCriticalBattery) && (
              <div style={{ background: showCriticalBattery ? '#FEF2F2' : '#FFFBEB', borderBottom: `1px solid ${showCriticalBattery ? '#FECACA' : '#FDE68A'}`, height: '44px', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', borderRadius: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BatteryLow size={16} color={showCriticalBattery ? '#DC2626' : '#D97706'} />
                  <span style={{ color: showCriticalBattery ? '#991B1B' : '#92400E', fontSize: '13px', fontWeight: 500 }}>
                    Device battery is {showCriticalBattery ? 'critical' : 'low'} - {device.batteryLevelPercentage}% remaining. Please charge.
                  </span>
                </div>
                <button onClick={() => (showCriticalBattery ? setShowCriticalBattery(false) : setShowLowBattery(false))} style={{ background: 'none', border: 'none', cursor: 'pointer', color: showCriticalBattery ? '#991B1B' : '#92400E' }}>
                  <X size={16} />
                </button>
              </div>
            )}

            {activeTab === 'emergency' && <ActiveEmergencyScreen onReturnToDashboard={() => setActiveTab('dashboard')} />}
            {activeTab === 'dashboard' && <CaregiverDashboard onNavigateTab={(tab) => setActiveTab(tab)} notificationPermission={notificationPermission} onRequestPermission={() => ('Notification' in window ? Notification.requestPermission().then(setNotificationPermission) : undefined)} />}

            {activeTab === 'alerts' && (
              <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="cg-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <div>
                      <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#212529', margin: 0 }}>Alert History</h2>
                      <p style={{ fontSize: '13px', color: '#6B7280', margin: '4px 0 0 0' }}>Complete log of emergency triggers, fall detections, and response escalation timelines.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <Funnel size={16} color="#6B7280" />
                      {(['all', 'fall', 'sos'] as const).map((filter) => (
                        <button key={filter} onClick={() => setAlertFilter(filter)} style={{ padding: '6px 16px', borderRadius: '9999px', border: alertFilter === filter ? '1px solid #3B82F6' : '1px solid #E9ECEF', backgroundColor: alertFilter === filter ? '#3B82F6' : '#F3F4F6', color: alertFilter === filter ? '#FFFFFF' : '#6B7280', fontSize: '13px', fontWeight: alertFilter === filter ? 600 : 500, cursor: 'pointer', textTransform: 'capitalize' }}>
                          {filter}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {alerts.filter((a) => alertFilter === 'all' || a.type === alertFilter).map((alert) => (
                      <div key={alert.id} onClick={() => setSelectedModalAlert(alert)} style={{ border: '1px solid #E9ECEF', borderRadius: '12px', padding: '20px 24px', backgroundColor: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: alert.type === 'fall' ? '#FEE2E2' : '#FEF3C7', color: alert.type === 'fall' ? '#DC2626' : '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <WarningCircle size={24} weight="fill" />
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ fontSize: '16px', fontWeight: 600, color: '#111827' }}>{alert.type === 'fall' ? 'Fall Detected' : 'SOS Pressed'}</span>
                              <span style={{ backgroundColor: '#F3F4F6', color: '#9CA3AF', borderRadius: '4px', padding: '2px 6px', fontSize: '11px', fontFamily: 'monospace' }}>{alert.id}</span>
                            </div>
                            <span style={{ fontSize: '13px', color: '#6B7280', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <MapPin size={12} weight="fill" color="#9CA3AF" />
                              {alert.location.address}
                            </span>
                          </div>
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: 500, color: alert.status === 'resolved' ? '#059669' : '#DC2626', backgroundColor: alert.status === 'resolved' ? '#F0FDF4' : '#FFF1F2', padding: '6px 14px', borderRadius: '9999px', border: `1px solid ${alert.status === 'resolved' ? '#D1FAE5' : '#FECACA'}` }}>
                          Handled by {alert.acknowledgedBy || 'Caregiver'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'location' && <div className="animate-fade-in-up"><div className="cg-card"><h2 style={{ fontSize: 20, fontWeight: 700, color: '#212529', marginBottom: 4 }}>Location Map</h2><MapContainer location={device.location} height="520px" /></div></div>}
            {activeTab === 'contacts' && <ContactReorderList />}
            {activeTab === 'device' && <CaregiverDeviceView />}
            {activeTab === 'settings' && <CaregiverSettingsView onNavigateTab={setActiveTab} />}
            {activeTab === 'subscription' && <CaregiverSubscriptionView />}
            {activeTab === 'support' && <CaregiverSupportView />}

            {selectedModalAlert && <IncidentDetailModal alert={selectedModalAlert} onClose={() => setSelectedModalAlert(null)} />}
          </main>
        </div>
      </div>
    </OverlayProvider>
  );
};
