import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { IncidentDetailModal } from '../caregiver/IncidentDetailModal';
import { ShieldAlert, Send } from 'lucide-react';
import { IncidentAlert } from '../../types';
import { formatTimeUtc } from '../common/formatDate';

interface OperatorNote {
  id: string;
  timestamp: string;
  operatorName: string;
  text: string;
}

export const OperatorAlertCenter: React.FC = () => {
  const { alerts, acknowledgeEmergency, resolveEmergency } = useAppState();
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('active');
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [operatorNoteInput, setOperatorNoteInput] = useState('');
  const [showDetailModalAlert, setShowDetailModalAlert] = useState<IncidentAlert | null>(null);

  const [operatorNotesLog, setOperatorNotesLog] = useState<Record<string, OperatorNote[]>>({
    'ALT-8891': [
      { id: 'opn-1', timestamp: new Date(Date.now() - 2.9 * 3600 * 1000).toISOString(), operatorName: 'Babajide Adeleke (#OP-4491)', text: 'Contacted Chinedu Okafor. He confirmed that Mama Ngozi is safe in her residence.' },
    ],
  });

  const activeAlerts = alerts.filter((a) => a.status === 'active' || a.status === 'escalating' || a.status === 'acknowledged');
  const resolvedAlerts = alerts.filter((a) => a.status === 'resolved' || a.status === 'cancelled');
  const displayedAlerts = filter === 'all' ? alerts : filter === 'active' ? activeAlerts : resolvedAlerts;
  const selectedAlert = alerts.find((a) => a.id === selectedAlertId) || activeAlerts[0] || alerts[0];

  const handleAddOperatorNote = () => {
    if (!operatorNoteInput || !selectedAlert) return;

    const newNote: OperatorNote = {
      id: `opn-${Date.now()}`,
      timestamp: new Date().toISOString(),
      operatorName: 'Babajide Adeleke (#OP-4491)',
      text: operatorNoteInput,
    };

    setOperatorNotesLog((prev) => ({
      ...prev,
      [selectedAlert.id]: [...(prev[selectedAlert.id] || []), newNote],
    }));

    acknowledgeEmergency(selectedAlert.id, `ARC Operator Babajide: ${operatorNoteInput}`);
    setOperatorNoteInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="card-surface" style={{ padding: '1.25rem 1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: activeAlerts.length > 0 ? 'var(--color-status-danger-bg)' : '#111827', borderColor: activeAlerts.length > 0 ? 'var(--color-status-danger-border)' : '#1F2937', color: '#F8FAFC' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '10px', borderRadius: 'var(--radius-md)', backgroundColor: activeAlerts.length > 0 ? 'var(--color-status-danger)' : 'var(--color-status-clear)', color: '#FFFFFF' }}>
            <ShieldAlert size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>ARC Emergency Dispatch Workbench</h2>
            <span style={{ fontSize: '12px', color: '#94A3B8' }}>Station #04 · Operator On Duty: <strong>Babajide Adeleke (#OP-4491)</strong></span>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span className="label-overline" style={{ color: '#94A3B8' }}>Active Emergencies</span>
          <div style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: activeAlerts.length > 0 ? 'var(--color-status-danger)' : 'var(--color-status-clear)' }}>
            {activeAlerts.length}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.25rem' }}>
        <div className="card-surface" style={{ padding: '1rem', borderRadius: 'var(--radius-lg)', backgroundColor: '#111827', borderColor: '#1F2937' }}>
          <div style={{ display: 'flex', backgroundColor: '#1E293B', padding: '3px', borderRadius: 'var(--radius-sm)', marginBottom: '1rem' }}>
            {(['active', 'all', 'resolved'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                style={{
                  flex: 1,
                  padding: '6px 0',
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'capitalize',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: filter === tab ? '#0F172A' : 'transparent',
                  color: filter === tab ? '#38BDF8' : '#94A3B8',
                }}
              >
                {tab} ({tab === 'active' ? activeAlerts.length : tab === 'resolved' ? resolvedAlerts.length : alerts.length})
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {displayedAlerts.map((a) => {
              const isSelected = selectedAlert?.id === a.id;
              const isUnresolved = a.status === 'active' || a.status === 'escalating' || a.status === 'acknowledged';

              return (
                <div
                  key={a.id}
                  onClick={() => setSelectedAlertId(a.id)}
                  style={{
                    padding: '12px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: isSelected ? '#1E293B' : '#0F172A',
                    border: isSelected ? '2px solid #38BDF8' : '1px solid #1F2937',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span className="text-mono" style={{ fontSize: '11px', color: '#94A3B8' }}>{a.id}</span>
                    <span className={`badge ${isUnresolved ? 'badge-danger' : 'badge-clear'}`}>{a.status.toUpperCase()}</span>
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#F8FAFC' }}>{a.wearerName}</div>
                  <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '2px' }}>
                    {a.type.toUpperCase()} · {formatTimeUtc(a.triggeredAt)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {selectedAlert ? (
          <div className="card-surface animate-fade-in-up" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)', backgroundColor: '#111827', borderColor: '#1F2937', color: '#F8FAFC' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1F2937', paddingBottom: '1rem', marginBottom: '1rem' }}>
              <div>
                <span className="text-mono label-overline" style={{ color: '#94A3B8' }}>INCIDENT DOSSIER {selectedAlert.id}</span>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#F8FAFC', margin: '2px 0' }}>
                  {selectedAlert.wearerName} — {selectedAlert.type.toUpperCase()} Alert
                </h2>
                <p style={{ fontSize: '13px', color: '#94A3B8' }}>
                  Customer: {selectedAlert.customerName} · Device Serial: {selectedAlert.deviceId}
                </p>
              </div>

              <button className="btn btn-secondary btn-sm" onClick={() => setShowDetailModalAlert(selectedAlert)}>
                Full Timeline Dossier
              </button>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '13px', fontWeight: 700, color: '#F8FAFC', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Traceable Operator Notes
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1rem' }}>
                {(operatorNotesLog[selectedAlert.id] || []).length === 0 ? (
                  <p style={{ fontSize: '12px', color: '#64748B' }}>No operator notes recorded yet for this incident.</p>
                ) : (
                  (operatorNotesLog[selectedAlert.id] || []).map((note) => (
                    <div key={note.id} style={{ backgroundColor: '#1E293B', padding: '10px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid #334155' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#38BDF8' }}>{note.operatorName}</span>
                        <span className="text-mono" style={{ fontSize: '10px', color: '#64748B' }}>{formatTimeUtc(note.timestamp)}</span>
                      </div>
                      <p style={{ fontSize: '13px', color: '#E2E8F0', lineHeight: 1.4 }}>"{note.text}"</p>
                    </div>
                  ))
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  className="sp-input"
                  placeholder='e.g. "Contacted Chinedu. He confirmed that Mama Ngozi is safe."'
                  value={operatorNoteInput}
                  onChange={(e) => setOperatorNoteInput(e.target.value)}
                  style={{ backgroundColor: '#0F172A', borderColor: '#334155', color: '#FFF' }}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddOperatorNote()}
                />
                <button className="btn btn-info btn-md" onClick={handleAddOperatorNote}>
                  <Send size={14} /> Log Note
                </button>
                <button className="btn btn-clear btn-md" onClick={() => resolveEmergency(selectedAlert.id, operatorNoteInput || 'Resolved by ARC Operator Babajide')}>
                  Resolve Alert
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="card-surface" style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#111827', borderColor: '#1F2937', color: '#94A3B8' }}>
            Select an alert from queue to inspect dossier.
          </div>
        )}
      </div>

      {showDetailModalAlert && (
        <IncidentDetailModal
          alert={showDetailModalAlert}
          onClose={() => setShowDetailModalAlert(null)}
        />
      )}
    </div>
  );
};

