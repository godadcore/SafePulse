import React, { useMemo, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { MapContainer } from '../common/MapContainer';
import { Shield, Phone, CheckCircle, PaperPlaneTilt, Radio, User } from '@phosphor-icons/react';
import { formatTimeUtc } from '../common/formatDate';
import { CustomerRecord, IncidentAlert } from '../../types';

type QueueItem = {
  customer: CustomerRecord;
  incident: IncidentAlert | null;
};

export const ArcConsole: React.FC = () => {
  const { alerts, customers, contacts, device, acknowledgeEmergency, resolveEmergency, simulateControlEvent } = useAppState();
  const [activeTab, setActiveTab] = useState<'live' | 'history' | 'all'>('live');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(customers[0]?.id || '');
  const [operatorNote, setOperatorNote] = useState('');

  const queue = useMemo<QueueItem[]>(() => {
    return customers.map((customer) => {
      const customerIncidents = alerts.filter(
        (a) =>
          a.customerName === customer.name ||
          a.wearerName === customer.wearerName ||
          a.deviceId === customer.deviceId
      );
      return { customer, incident: customerIncidents[0] || null };
    });
  }, [customers, alerts]);

  const liveQueue = queue.filter((item) => item.incident && (item.incident.status === 'active' || item.incident.status === 'escalating' || item.incident.status === 'acknowledged'));
  const historyQueue = queue.filter((item) => item.incident && (item.incident.status === 'resolved' || item.incident.status === 'cancelled'));
  const idleQueue = queue.filter((item) => !item.incident);
  const visibleQueue = activeTab === 'live' ? liveQueue : activeTab === 'history' ? [...historyQueue, ...idleQueue] : queue;

  const selectedItem = queue.find((item) => item.customer.id === selectedCustomerId) || visibleQueue[0] || queue[0];
  const selectedCustomer = selectedItem?.customer || customers[0];
  const selectedAlert = selectedItem?.incident || null;

  const timeline = useMemo(() => {
    if (!selectedAlert) {
      return [
        { t: formatTimeUtc(device.lastHeartbeat), label: 'No open incident', tone: 'info' as const },
        { t: formatTimeUtc(device.lastHeartbeat), label: `${selectedCustomer.wearerName} is under routine monitoring`, tone: 'success' as const },
      ];
    }

    return [
      { t: formatTimeUtc(selectedAlert.triggeredAt), label: `${selectedAlert.type.toUpperCase()} received`, tone: 'critical' as const },
      ...selectedAlert.contactAttempts.map((attempt) => ({
        t: formatTimeUtc(attempt.timestamp),
        label: `${attempt.contactName} · ${attempt.status.replace('_', ' ')}`,
        tone: attempt.status === 'acknowledged' ? ('success' as const) : ('info' as const),
      })),
      ...(selectedAlert.status === 'resolved'
        ? [{ t: formatTimeUtc(selectedAlert.resolvedAt || selectedAlert.triggeredAt), label: 'Resolved', tone: 'success' as const }]
        : []),
    ];
  }, [selectedAlert, selectedCustomer.wearerName, device.lastHeartbeat]);

  const mapLocation = selectedAlert?.location || device.location;
  const responderLocation = selectedAlert?.status === 'acknowledged'
    ? {
        ...selectedAlert.location,
        latitude: selectedAlert.location.latitude + 0.005,
        longitude: selectedAlert.location.longitude + 0.005,
      }
    : null;

  const handleAcknowledge = () => {
    if (!selectedAlert) return;
    acknowledgeEmergency(selectedAlert.id, 'ARC Operator Babajide Adeleke');
  };

  const handleDispatch = () => {
    if (!selectedAlert) {
      simulateControlEvent('gps_update', {
        title: 'Dispatch attempted',
        detail: `No open incident for ${selectedCustomer.wearerName}.`,
        severity: 'warning',
      });
      return;
    }

    simulateControlEvent('resolved', {
      title: 'Dispatch queued',
      detail: `Dispatch response sent for ${selectedCustomer.wearerName}.`,
      severity: 'warning',
    });
  };

  const handleResolve = () => {
    if (!selectedAlert) return;
    resolveEmergency(selectedAlert.id, operatorNote || 'Resolved by ARC operator');
  };

  return (
    <div className="operator-portal-root" style={{ minHeight: '100vh' }}>
      <header style={{ height: 'var(--header-height)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(14px)', borderBottom: '1px solid var(--op-border)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: 'linear-gradient(135deg, #0F172A, #334155)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}>
            <Shield size={20} weight="fill" />
          </div>
          <div>
            <div style={{ fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--op-text-primary)' }}>SafePulse ARC</div>
            <div style={{ fontSize: 12, color: 'var(--op-text-tertiary)' }}>24/7 Alarm Receiving Centre</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 12, color: 'var(--op-text-secondary)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Radio size={14} weight="fill" color="var(--color-status-clear)" /> Telemetry live</span>
          <span>Operator: Babajide Adeleke</span>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '320px minmax(0, 1fr) 360px', gap: 16, padding: 16 }}>
        <aside className="op-card" style={{ padding: 24, minHeight: 'calc(100vh - 96px)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
            <div className="op-card" style={{ padding: '12px 14px', borderRadius: 16, boxShadow: 'none', background: 'linear-gradient(180deg, #FFFFFF, #F8FAFC)' }}>
              <div className="label-overline" style={{ marginBottom: 4 }}>Live Clients</div>
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, color: 'var(--op-text-primary)' }}>{liveQueue.length}</div>
            </div>
            <div className="op-card" style={{ padding: '12px 14px', borderRadius: 16, boxShadow: 'none', background: 'linear-gradient(180deg, #FFFFFF, #F8FAFC)' }}>
              <div className="label-overline" style={{ marginBottom: 4 }}>Resolved Today</div>
              <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1, color: 'var(--op-text-primary)' }}>{historyQueue.length}</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span className="label-overline">Client Queue</span>
            <button
              onClick={() => simulateControlEvent('gps_update', { title: 'Telemetry ping', detail: 'Fresh GPS update received from the control room.' })}
              className="btn btn-secondary btn-sm"
              style={{ borderRadius: 9999 }}
            >
              Simulate ping
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
            {(['live', 'history', 'all'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="btn btn-sm"
                style={{
                  borderRadius: 9999,
                  textTransform: 'capitalize',
                  backgroundColor: activeTab === tab ? '#0F9B8E' : '#F3F4F6',
                  color: activeTab === tab ? '#FFFFFF' : '#6B7280',
                  border: activeTab === tab ? '1px solid #0F9B8E' : '1px solid #E9ECEF',
                  boxShadow: activeTab === tab ? '0 4px 14px rgba(15, 155, 142, 0.3)' : 'none',
                  opacity: 1,
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {visibleQueue.map((item) => {
              const { customer, incident } = item;
              const isSelected = selectedCustomer?.id === customer.id;
              const statusLabel = incident
                ? incident.status === 'resolved' || incident.status === 'cancelled'
                  ? 'Resolved'
                  : incident.status === 'acknowledged'
                    ? 'In Response'
                    : 'Alert Active'
                : customer.onboardingStatus === 'complete'
                  ? 'Monitoring'
                  : 'Onboarding';

              return (
                <button
                  key={customer.id}
                  onClick={() => setSelectedCustomerId(customer.id)}
                  style={{
                    textAlign: 'left',
                    borderRadius: 16,
                    padding: 16,
                    border: isSelected ? '1px solid rgba(15,155,142,0.28)' : '1px solid var(--op-border)',
                    background: isSelected ? 'linear-gradient(180deg, #ECFDF5, #FFFFFF)' : '#FFFFFF',
                    color: 'var(--op-text-primary)',
                    cursor: 'pointer',
                    boxShadow: isSelected ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                    <span className="text-mono" style={{ fontSize: 11, color: 'var(--op-text-tertiary)' }}>{customer.id}</span>
                    <span className="op-pill-badge">{statusLabel}</span>
                  </div>
                  <div style={{ fontWeight: 700 }}>{customer.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--op-text-tertiary)', marginTop: 4 }}>{customer.wearerName}</div>
                </button>
              );
            })}
          </div>
        </aside>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
          <div className="op-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <div className="label-overline">Live Workspace</div>
                <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, color: 'var(--op-text-primary)' }}>
                  {selectedCustomer?.wearerName || 'No client selected'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--op-text-secondary)', marginTop: 4 }}>
                  {selectedAlert ? `Incident open: ${selectedAlert.type.toUpperCase()}` : 'No open incident - monitoring only'}
                </div>
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <MapContainer
                location={mapLocation}
                responderLocation={responderLocation}
                isEmergency={Boolean(selectedAlert && selectedAlert.status !== 'resolved')}
                height="420px"
              />
              <div className="op-map-panel" style={{ top: 16, left: 16, width: 290 }}>
                <div className="label-overline" style={{ marginBottom: 6 }}>Client Summary</div>
                <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--op-text-primary)' }}>
                  <User size={14} weight="fill" /> {selectedCustomer?.name || 'Client'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--op-text-secondary)', marginTop: 6 }}>{selectedCustomer?.wearerName}</div>
                <div style={{ fontSize: 12, color: 'var(--op-text-secondary)', marginTop: 4 }}>
                  {selectedAlert ? `Incident ${selectedAlert.id}` : 'No incident open'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--op-text-secondary)', marginTop: 4 }}>GPS accuracy {mapLocation.accuracyMeters}m</div>
                <div style={{ fontSize: 12, color: 'var(--op-text-secondary)', marginTop: 4 }}>
                  Battery {device.batteryLevelPercentage}% · {device.activeConnectionType === 'bluetooth' ? 'Bluetooth' : device.activeConnectionType === 'wifi' ? 'WiFi' : 'Offline'}
                </div>
              </div>
            </div>
          </div>

          <div className="op-card" style={{ padding: 24 }}>
            <div className="section-header" style={{ marginBottom: 12 }}><h2>Incident Timeline</h2></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {timeline.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{ fontSize: 11, color: 'var(--op-text-tertiary)', width: 52, flexShrink: 0 }}>{item.t}</div>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: item.tone === 'critical' ? 'var(--color-status-danger)' : item.tone === 'success' ? 'var(--color-status-clear)' : 'var(--color-status-info)',
                      marginTop: 4,
                    }}
                  />
                  <div style={{ fontSize: 13, color: 'var(--op-text-primary)' }}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </main>

        <aside className="op-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div className="label-overline">Response Actions</div>
              <div style={{ fontSize: 20, fontWeight: 800, marginTop: 4, color: 'var(--op-text-primary)' }}>Operator Dossier</div>
            </div>
            <Phone size={18} weight="regular" color="var(--color-status-info)" />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn-primary btn-md" style={{ borderRadius: 9999 }} onClick={handleAcknowledge} disabled={!selectedAlert}>
              <CheckCircle size={14} weight="fill" />
              Acknowledge
            </button>
            <button
              className="btn btn-secondary btn-md"
              style={{
                borderRadius: 9999,
                backgroundColor: '#F3F4F6',
                color: '#374151',
                border: '1px solid #E9ECEF',
                opacity: 1,
                boxShadow: 'none',
              }}
              onClick={handleDispatch}
            >
              <PaperPlaneTilt size={14} weight="fill" />
              Dispatch Response
            </button>
            <button className="btn btn-clear btn-md" style={{ borderRadius: 9999 }} onClick={handleResolve} disabled={!selectedAlert}>
              <CheckCircle size={14} weight="fill" />
              Resolve Incident
            </button>
          </div>

          <div style={{ marginTop: 16 }}>
            <div className="label-overline" style={{ marginBottom: 8 }}>Emergency Contacts</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {contacts.map((c) => (
                <div key={c.id} className="op-card" style={{ padding: 12, borderRadius: 12, boxShadow: 'none', background: '#F8FAFC' }}>
                  <div style={{ fontWeight: 700, color: 'var(--op-text-primary)' }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--op-text-secondary)' }}>{c.relationship}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 16 }}>
            <div className="label-overline" style={{ marginBottom: 8 }}>Operator Note</div>
            <textarea
              value={operatorNote}
              onChange={(e) => setOperatorNote(e.target.value)}
              placeholder="Record operational notes for this incident..."
              style={{
                width: '100%',
                minHeight: 120,
                borderRadius: 16,
                border: '1px solid var(--op-border)',
                padding: 14,
                resize: 'vertical',
                color: 'var(--op-text-primary)',
                background: '#FFFFFF',
              }}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};
