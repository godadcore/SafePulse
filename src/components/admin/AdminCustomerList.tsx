import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { CustomerRecord } from '../../types';
import { Search } from 'lucide-react';
import { CustomSelect } from '../common/CustomSelect';

export const AdminCustomerList: React.FC = () => {
  const { customers, updateOnboardingStep, openInvoice, claimCustomerAccount } = useAppState();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'complete' | 'in_progress'>('all');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(customers[0]?.id || null);

  const filteredCustomers = customers.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.wearerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.deviceId && c.deviceId.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' ? true : c.onboardingStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId) || customers[0];
  const connectedDevices = customers.filter(c => Boolean(c.deviceId)).length;
  const attentionDevices = customers.filter(c => c.billingStatus === 'failed' || c.onboardingStatus !== 'complete').length;
  const failedBilling = customers.filter(c => c.billingStatus === 'failed').length;

  return (
    <div className="overview-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--ad-text-primary)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {[
          { label: 'Total Active Accounts', value: `${customers.length.toLocaleString()} Customers`, color: 'var(--ad-text-primary)' },
          { label: 'Active Hardware Fleet', value: `${connectedDevices.toLocaleString()} Devices`, color: 'var(--color-status-clear)' },
          { label: 'Devices Needing Attention', value: `${attentionDevices.toLocaleString()} Units`, color: 'var(--color-status-warning)' },
          { label: 'Failed Billing Accounts', value: `${failedBilling.toLocaleString()} Failed`, color: 'var(--color-status-danger)' },
        ].map(stat => (
          <div key={stat.label} className="ad-card" style={{ padding: '1.25rem', borderRadius: '16px' }}>
            <span className="label-overline" style={{ color: 'var(--ad-text-secondary)' }}>{stat.label}</span>
            <div style={{ fontSize: '1.875rem', fontWeight: 800, color: stat.color, marginTop: '4px', fontFamily: 'var(--font-mono)', lineHeight: 1.1 }}>
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '1.25rem' }}>
        <div className="ad-card" style={{ padding: '1.25rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--ad-text-secondary)' }} />
              <input
                type="text"
                className="sp-input"
                placeholder="Search customers by name, wearer, or device serial..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '36px', color: 'var(--ad-text-primary)' }}
              />
            </div>
            <div style={{ width: 220 }}>
              <CustomSelect
                value={statusFilter}
                onChange={(val) => setStatusFilter(val as 'all' | 'complete' | 'in_progress')}
                options={[
                  { value: 'all', label: 'All Statuses' },
                  { value: 'complete', label: 'Go Live (Complete)' },
                  { value: 'in_progress', label: 'Pending Onboarding' },
                ]}
              />
            </div>
          </div>

          <table className="sp-table">
            <thead>
              <tr>
                <th>Customer / Wearer</th>
                <th>Device ID</th>
                <th>Onboarding</th>
                <th>Billing</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map(c => {
                const isSelected = selectedCustomer?.id === c.id;
                return (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedCustomerId(c.id)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedCustomerId(c.id);
                    }}
                    style={{
                      backgroundColor: isSelected ? 'var(--color-status-clear-bg)' : 'transparent',
                      outline: isSelected ? '2px solid var(--color-status-clear-border)' : 'none',
                      boxShadow: isSelected ? '0 0 0 1px rgba(16,185,129,0.18), 0 10px 24px rgba(16,185,129,0.10)' : 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <td>
                      <span style={{ fontWeight: 700, color: 'var(--ad-text-primary)', display: 'block' }}>{c.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--ad-text-secondary)' }}>{c.wearerName}</span>
                    </td>
                    <td className="text-mono" style={{ color: 'var(--ad-text-primary)' }}>
                      {c.deviceId ? c.deviceId : <span style={{ color: 'var(--ad-text-secondary)' }}>Unassigned</span>}
                    </td>
                    <td>
                      <span className={`badge ${c.onboardingStatus === 'complete' ? 'badge-clear' : 'badge-warning'}`} style={{ opacity: 1 }}>
                        {c.onboardingStatus === 'complete' ? 'Go Live' : 'In Setup'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${c.billingStatus === 'paid' ? 'badge-clear' : 'badge-danger'}`} style={{ opacity: 1 }}>
                        {c.billingStatus.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {selectedCustomer && (
          <div className="ad-card overview-section" style={{ padding: '1.25rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ borderBottom: '1px solid var(--ad-border)', paddingBottom: '0.75rem' }}>
              <span className="text-mono label-overline" style={{ color: 'var(--ad-text-secondary)' }}>CUSTOMER {selectedCustomer.id}</span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--ad-text-primary)', margin: '2px 0' }}>
                {selectedCustomer.name}
              </h3>
              <p style={{ fontSize: '12px', color: 'var(--ad-text-secondary)' }}>
                Protecting: <strong>{selectedCustomer.wearerName}</strong> · {selectedCustomer.phone}
              </p>
              {selectedCustomer.accountClaimedBy && (
                <div style={{ marginTop: 8, fontSize: '12px', color: 'var(--color-status-warning-dark)' }}>
                  Claimed by {selectedCustomer.accountClaimedBy}
                  {selectedCustomer.accountClaimReason ? ` · ${selectedCustomer.accountClaimReason}` : ''}
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              <button
                type="button"
                className="btn btn-clear btn-sm"
                style={{ borderRadius: 9999, justifyContent: 'center' }}
                onClick={() => openInvoice(selectedCustomer.id)}
              >
                View Invoice {selectedCustomer.invoiceId ? `(${selectedCustomer.invoiceId})` : ''}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ borderRadius: 9999, justifyContent: 'center' }}
                onClick={() => claimCustomerAccount(selectedCustomer.id, 'SuperAdmin: Babajide Adeleke', 'Manual account review')}
              >
                Claim Account
              </button>
            </div>

            <div>
              <h4 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ad-text-primary)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Go-Live Onboarding Checklist
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  { key: 'deviceAssigned', label: '1. Customer Created & Device Assigned', desc: selectedCustomer.deviceId || 'Unassigned' },
                  { key: 'simAssigned', label: '2. SIM Paired', desc: selectedCustomer.simId || 'Unassigned' },
                  { key: 'contactsAdded', label: '3. Emergency Contacts Configured', desc: 'Primary & secondary contacts set' },
                  { key: 'testAlertConfirmed', label: '4. Test Alert Executed', desc: 'Test signal verified' },
                  { key: 'operatorVerified', label: '5. ARC Operator Verification', desc: 'Control room confirmed payload' },
                  { key: 'goLive', label: '6. Account Activated — GO LIVE', desc: 'Deploy live safety monitoring' }
                ].map(step => {
                  const isDone = selectedCustomer.onboardingSteps[step.key as keyof CustomerRecord['onboardingSteps']];
                  return (
                    <div
                      key={step.key}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: isDone ? 'var(--color-status-clear-bg)' : '#F8FAFC',
                        border: isDone ? '1px solid var(--color-status-clear-border)' : '1px solid var(--ad-border)',
                      }}
                    >
                      <div>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ad-text-primary)', display: 'block' }}>
                          {step.label}
                        </span>
                        <span style={{ fontSize: '10px', color: 'var(--ad-text-secondary)' }}>{step.desc}</span>
                      </div>
                      <button
                        className={`btn btn-sm ${isDone ? 'btn-clear' : 'btn-secondary'}`}
                        onClick={() => updateOnboardingStep(selectedCustomer.id, step.key as any, !isDone)}
                        style={{ borderRadius: 9999 }}
                      >
                        {isDone ? '✓ Done' : 'Mark'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
