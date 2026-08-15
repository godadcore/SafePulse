import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { CheckCircle2, Clock } from 'lucide-react';
import { CustomerRecord } from '../../types';

const STEP_LABELS: { key: keyof CustomerRecord['onboardingSteps']; label: string; desc: string }[] = [
  { key: 'deviceAssigned', label: '1. Hardware Device Assigned', desc: 'Select device from inventory' },
  { key: 'simAssigned', label: '2. SIM Paired', desc: 'Pair ICCID SIM card to device' },
  { key: 'contactsAdded', label: '3. Emergency Contacts Configured', desc: 'At least 1 emergency contact required' },
  { key: 'testAlertConfirmed', label: '4. Test Alert Executed', desc: 'Simulated fall/SOS test verified' },
  { key: 'operatorVerified', label: '5. ARC Operator Verification', desc: 'Control room verified signal payload' },
  { key: 'goLive', label: '6. Account Marked GO LIVE', desc: 'Deploy live safety monitoring' },
];

export const AdminOnboardingView: React.FC = () => {
  const { customers, updateOnboardingStep } = useAppState();
  const [selectedId, setSelectedId] = useState<string | null>(customers[0]?.id || null);

  const selected = customers.find(c => c.id === selectedId) || customers[0];
  const totalSteps = STEP_LABELS.length;

  const getProgress = (c: CustomerRecord) => {
    const done = Object.values(c.onboardingSteps).filter(Boolean).length;
    return { done, pct: Math.round((done / totalSteps) * 100) };
  };

  const statusBadge = (c: CustomerRecord) => {
    if (c.onboardingStatus === 'complete') return <span className="badge badge-clear">Go Live</span>;
    if (c.onboardingStatus === 'in_progress') return <span className="badge badge-warning">In Progress</span>;
    return <span className="badge badge-neutral">Not Started</span>;
  };

  return (
    <div className="overview-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--ad-text-primary)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
        {[
          { label: 'Accounts Live', value: customers.filter(c => c.onboardingStatus === 'complete').length, color: 'var(--color-status-clear)' },
          { label: 'In Setup', value: customers.filter(c => c.onboardingStatus === 'in_progress').length, color: 'var(--color-status-warning)' },
          { label: 'Not Started', value: customers.filter(c => c.onboardingStatus === 'not_started').length, color: 'var(--ad-text-secondary)' },
        ].map(s => (
          <div key={s.label} className="ad-card" style={{ padding: '1.25rem', borderRadius: '16px' }}>
            <span className="label-overline" style={{ display: 'block', marginBottom: '6px', color: 'var(--ad-text-secondary)' }}>{s.label}</span>
            <span style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: s.color, lineHeight: 1 }}>
              {s.value}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '1.25rem' }}>
        <div className="ad-card" style={{ padding: '1rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <h3 style={{ fontSize: '13px', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--ad-text-primary)' }}>Customer Accounts</h3>
          {customers.map(c => {
            const { done, pct } = getProgress(c);
            const isSelected = selectedId === c.id;
            return (
              <div
                key={c.id}
                onClick={() => setSelectedId(c.id)}
                className="ad-card interactive"
                style={{
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  border: isSelected ? '2px solid var(--color-status-info)' : '1px solid var(--ad-border)',
                  backgroundColor: isSelected ? 'var(--bg-subtle)' : '#FFFFFF',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: '13px', color: 'var(--ad-text-primary)', display: 'block' }}>{c.name}</span>
                    <span style={{ fontSize: '11px', color: 'var(--ad-text-secondary)' }}>{c.wearerName}</span>
                  </div>
                  {statusBadge(c)}
                </div>
                <div>
                  <div style={{ height: '4px', backgroundColor: 'var(--ad-border)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      backgroundColor: pct === 100 ? 'var(--color-status-clear)' : 'var(--color-status-warning)',
                      borderRadius: 'var(--radius-full)',
                      transition: 'width 0.5s var(--ease-decel)',
                    }} />
                  </div>
                  <span style={{ fontSize: '10px', color: 'var(--ad-text-secondary)', marginTop: '3px', display: 'block' }}>
                    {done}/{totalSteps} steps complete
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {selected && (
          <div className="ad-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
            <div style={{ borderBottom: '1px solid var(--ad-border)', paddingBottom: '1rem', marginBottom: '1.25rem' }}>
              <span className="label-overline" style={{ color: 'var(--ad-text-secondary)' }}>{selected.id}</span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '2px', marginBottom: '4px', color: 'var(--ad-text-primary)' }}>{selected.name}</h2>
              <p style={{ fontSize: '13px', color: 'var(--ad-text-secondary)' }}>
                Wearer: {selected.wearerName} · {selected.email}
              </p>
            </div>

            <h3 style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ad-text-secondary)', marginBottom: '1rem' }}>
              6-Step Go-Live Checklist
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {STEP_LABELS.map(step => {
                const isDone = selected.onboardingSteps[step.key];
                return (
                  <div
                    key={step.key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isDone ? 'var(--color-status-clear-bg)' : '#F8FAFC',
                      border: isDone ? '1px solid var(--color-status-clear-border)' : '1px solid var(--ad-border)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        backgroundColor: isDone ? 'var(--color-status-clear)' : 'var(--ad-border)',
                        color: isDone ? '#FFF' : 'var(--ad-text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        {isDone ? <CheckCircle2 size={15} /> : <Clock size={14} />}
                      </div>
                      <div>
                        <span style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: isDone ? 'var(--color-status-clear-dark)' : 'var(--ad-text-primary)',
                          display: 'block',
                        }}>
                          {step.label}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--ad-text-secondary)' }}>{step.desc}</span>
                      </div>
                    </div>

                    <button
                      className={`btn btn-sm ${isDone ? 'btn-clear' : 'btn-secondary'}`}
                      onClick={() => updateOnboardingStep(selected.id, step.key, !isDone)}
                      style={{ borderRadius: 9999 }}
                    >
                      {isDone ? '✓ Done' : 'Mark Complete'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
