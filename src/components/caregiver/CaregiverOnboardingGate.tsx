import React, { useMemo, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ShieldCheck, QrCode, ArrowRight, LockKey, User } from '@phosphor-icons/react';

export const CaregiverOnboardingGate: React.FC = () => {
  const { customers, signInCaregiverWithCode } = useAppState();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState<string>('Scan the key card or enter your login code to continue.');
  const [tone, setTone] = useState<'neutral' | 'success' | 'danger'>('neutral');

  const onboardingQueue = useMemo(
    () => customers.filter((customer) => customer.onboardingStatus !== 'complete' || !customer.accountClaimedBy),
    [customers]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = signInCaregiverWithCode(code);
    setMessage(result.message);
    setTone(result.ok ? 'success' : 'danger');
    if (result.ok) setCode('');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F8F9FA', display: 'grid', placeItems: 'center', padding: '32px' }}>
      <div className="cg-card" style={{ width: '100%', maxWidth: 1120, padding: 0, overflow: 'hidden', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr' }}>
        <div style={{ padding: 40, background: 'linear-gradient(135deg, #FFFFFF 0%, #EEF6FF 100%)' }}>
          <div className="cg-pill-badge" style={{ width: 'fit-content', marginBottom: 18, background: '#EFF6FF', color: '#2563EB' }}>
            <ShieldCheck size={14} weight="fill" />
            SafePulse onboarding
          </div>
          <h1 style={{ fontSize: 34, lineHeight: 1.08, margin: 0, color: '#111827', letterSpacing: '-0.04em' }}>
            Scan your access key to open your caregiver portal.
          </h1>
          <p style={{ marginTop: 16, color: '#6B7280', fontSize: 15, lineHeight: 1.7, maxWidth: 560 }}>
            New accounts start here. Enter the login code from the key card, claim the account, and continue to subscription, contacts, device tracking, and emergency history.
          </p>

          <form onSubmit={handleSubmit} style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 320px', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 14, left: 14, color: '#94A3B8' }}>
                <LockKey size={18} weight="regular" />
              </div>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter login code e.g. SAFE-8842"
                className="sp-input"
                style={{ paddingLeft: 44, background: '#FFFFFF', borderColor: '#D1D5DB', color: '#111827' }}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-md" style={{ borderRadius: 9999, minWidth: 160 }}>
              Continue
              <ArrowRight size={16} weight="bold" />
            </button>
          </form>

          <div
            style={{
              marginTop: 16,
              padding: '14px 16px',
              borderRadius: 14,
              border: `1px solid ${tone === 'danger' ? '#FECACA' : tone === 'success' ? '#BBF7D0' : '#E5E7EB'}`,
              background: tone === 'danger' ? '#FEF2F2' : tone === 'success' ? '#F0FDF4' : '#F9FAFB',
              color: tone === 'danger' ? '#B91C1C' : tone === 'success' ? '#047857' : '#374151',
              fontSize: 14,
            }}
          >
            {message}
          </div>
        </div>

        <div style={{ padding: 32, background: '#FFFFFF', borderLeft: '1px solid #E9ECEF' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ width: 44, height: 44, borderRadius: 14, background: '#EFF6FF', color: '#3B82F6', display: 'grid', placeItems: 'center' }}>
              <QrCode size={22} weight="fill" />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#111827' }}>Available onboarding codes</div>
              <div style={{ fontSize: 13, color: '#6B7280' }}>Use any unlocked demo account below.</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {customers.map((customer) => (
              <button
                key={customer.id}
                type="button"
                onClick={() => setCode(customer.accessCode)}
                className="cg-card"
                style={{
                  padding: 14,
                  borderRadius: 14,
                  textAlign: 'left',
                  boxShadow: 'none',
                  background: customer.onboardingStatus === 'complete' ? '#F8FAFC' : '#FFFFFF',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: '#111827', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <User size={14} weight="fill" color="#3B82F6" />
                      {customer.name}
                    </div>
                    <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>{customer.wearerName}</div>
                  </div>
                  <span className="cg-pill-badge">{customer.accessCode}</span>
                </div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 8 }}>
                  {customer.onboardingStatus === 'complete' ? 'Ready to sign in' : 'Still onboarding'}
                </div>
              </button>
            ))}
          </div>

          <div style={{ marginTop: 20, padding: 14, borderRadius: 14, background: '#F9FAFB', border: '1px solid #E9ECEF', color: '#6B7280', fontSize: 13, lineHeight: 1.6 }}>
            Once signed in, the portal can show subscription, alerts, contacts, and device status for the selected account.
          </div>

          <div style={{ marginTop: 20 }}>
            <div className="label-overline" style={{ marginBottom: 10 }}>Onboarding queue</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {onboardingQueue.map((customer) => (
                <div key={customer.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center', padding: '10px 12px', borderRadius: 12, background: '#F8FAFC', border: '1px solid #E9ECEF' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#111827' }}>{customer.name}</div>
                    <div style={{ fontSize: 12, color: '#6B7280' }}>{customer.onboardingStatus}</div>
                  </div>
                  <span className="cg-pill-badge">Claim key</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
