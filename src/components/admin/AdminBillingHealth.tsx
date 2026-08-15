import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { CreditCard, AlertCircle, CheckCircle2, RefreshCw, TrendingUp } from 'lucide-react';

export const AdminBillingHealth: React.FC = () => {
  const { customers, retryBilling, openInvoice } = useAppState();

  const totalMRR = customers.filter(c => c.billingStatus === 'paid').reduce((sum, c) => sum + c.monthlyFeeUsd, 0);
  const failedRevenue = customers.filter(c => c.billingStatus === 'failed' || c.billingStatus === 'suspended').reduce((sum, c) => sum + c.monthlyFeeUsd, 0);

  const statusBadge = (status: string) => {
    if (status === 'paid') return <span className="badge badge-clear">PAID</span>;
    if (status === 'pending') return <span className="badge badge-warning">PENDING</span>;
    if (status === 'failed') return <span className="badge badge-danger">FAILED</span>;
    return <span className="badge badge-neutral">{status.toUpperCase()}</span>;
  };

  return (
    <div className="overview-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--ad-text-primary)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {[
          { label: 'Active MRR', value: `₦${totalMRR.toFixed(0)}`, color: 'var(--color-status-clear)', icon: <TrendingUp size={18} color="var(--color-status-clear)" /> },
          { label: 'Accounts - Paid', value: `${customers.filter(c => c.billingStatus === 'paid').length}`, color: 'var(--color-status-clear)', icon: <CheckCircle2 size={18} color="var(--color-status-clear)" /> },
          { label: 'Accounts - Pending', value: `${customers.filter(c => c.billingStatus === 'pending').length}`, color: 'var(--color-status-warning)', icon: <AlertCircle size={18} color="var(--color-status-warning)" /> },
          { label: 'Revenue at Risk', value: `₦${failedRevenue.toFixed(0)}`, color: 'var(--color-status-danger)', icon: <CreditCard size={18} color="var(--color-status-danger)" /> },
        ].map(stat => (
          <div key={stat.label} className="ad-card" style={{ padding: '1.25rem', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="label-overline" style={{ color: 'var(--ad-text-secondary)' }}>{stat.label}</span>
              {stat.icon}
            </div>
            <span style={{ fontSize: '1.875rem', fontWeight: 800, fontFamily: 'var(--font-mono)', color: stat.color, lineHeight: 1 }}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      <div className="ad-card" style={{ padding: '1.5rem', borderRadius: '16px' }}>
        <div className="section-header" style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ color: 'var(--ad-text-primary)' }}>Subscription &amp; Payment Ledger</h2>
        </div>

        <table className="sp-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Wearer</th>
              <th>Plan / MRR</th>
              <th>Last Charge Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td>
                  <span style={{ fontWeight: 600, color: 'var(--ad-text-primary)', display: 'block' }}>{c.name}</span>
                  <span className="text-mono" style={{ fontSize: '10px', color: 'var(--ad-text-secondary)' }}>{c.id}</span>
                </td>
                <td style={{ color: 'var(--ad-text-secondary)' }}>{c.wearerName}</td>
                <td>
                  <span className="text-mono" style={{ fontWeight: 700, color: 'var(--ad-text-primary)' }}>
                    ₦{c.monthlyFeeUsd.toLocaleString()}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--ad-text-secondary)', display: 'block' }}>/month</span>
                </td>
                <td className="text-mono" style={{ fontSize: '12px', color: 'var(--ad-text-primary)' }}>{c.lastBillingDate}</td>
                <td>{statusBadge(c.billingStatus)}</td>
                <td>
                  {c.billingStatus === 'failed' ? (
                    <button className="btn btn-danger btn-sm" onClick={() => retryBilling(c.id)}>
                      <RefreshCw size={13} />
                      Retry Charge
                    </button>
                  ) : (
                    <button className="btn btn-ghost btn-sm" style={{ fontSize: '12px', color: 'var(--color-status-info)' }} onClick={() => openInvoice(c.id)}>
                      View Invoice
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {customers.some(c => c.billingStatus === 'failed') && (
          <div style={{
            marginTop: '1rem',
            padding: '1rem 1.25rem',
            backgroundColor: 'var(--color-status-danger-bg)',
            border: '1px solid var(--color-status-danger-border)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <AlertCircle size={18} color="var(--color-status-danger-dark)" />
            <div>
              <span style={{ fontWeight: 700, fontSize: '13px', color: 'var(--color-status-danger-dark)', display: 'block' }}>
                Payment failures require immediate action
              </span>
              <span style={{ fontSize: '12px', color: 'var(--color-status-danger-dark)', opacity: 1 }}>
                Accounts with failed billing may lose monitoring coverage. Retry charges or contact customers.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
