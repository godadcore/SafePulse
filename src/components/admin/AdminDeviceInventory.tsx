import React, { useMemo, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Cpu, CheckCircle2, AlertCircle, Radio, Battery, Wifi, MapPin, RefreshCw } from 'lucide-react';

export const AdminDeviceInventory: React.FC = () => {
  const { customers } = useAppState();
  const [selectedId, setSelectedId] = useState(customers[0]?.deviceId || '');

  const devices = useMemo(() => {
    return customers.map((customer, index) => ({
      id: customer.deviceId || `UNASSIGNED-${index + 1}`,
      serialNumber: customer.simId || 'SIM not assigned',
      customer: customer.name,
      wearer: customer.wearerName,
      battery: customer.onboardingStatus === 'complete' ? 82 - index * 9 : 18,
      connectivity: customer.onboardingStatus === 'complete' ? 'connected' : 'disconnected',
      signal: customer.onboardingStatus === 'complete' ? -65 - index * 3 : null,
      firmware: index === 0 ? 'v2.4.12-ng' : index === 1 ? 'v2.4.11-ng' : index === 2 ? 'v2.4.10-ng' : 'pending-setup',
      location: customer.onboardingStatus === 'complete'
        ? 'Victoria Island, Lagos'
        : 'Not assigned yet - onboarding incomplete',
      lastHeartbeat: new Date(Date.now() - (index + 2) * 6 * 60 * 1000).toISOString(),
      status: customer.onboardingStatus === 'complete' ? 'active' : 'warning',
      billingStatus: customer.billingStatus,
    }));
  }, [customers]);

  const selected = devices.find(d => d.id === selectedId) || devices[0];

  const statusColors: Record<string, string> = {
    active: 'var(--color-status-clear)',
    warning: 'var(--color-status-warning)',
    offline: 'var(--color-status-danger)',
  };

  const badgeClass: Record<string, string> = {
    active: 'badge badge-clear',
    warning: 'badge badge-warning',
    offline: 'badge badge-danger',
  };

  return (
    <div className="overview-section" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: 'var(--ad-text-primary)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
        {[
          { label: 'Total Deployed', value: `${devices.length}`, color: 'var(--ad-text-primary)' },
          { label: 'Online & Active', value: `${devices.filter(d => d.status === 'active').length}`, color: 'var(--color-status-clear)' },
          { label: 'Low Battery', value: `${devices.filter(d => d.battery > 0 && d.battery < 20).length}`, color: 'var(--color-status-warning)' },
          { label: 'Needs Setup', value: `${devices.filter(d => d.status !== 'active').length}`, color: 'var(--color-status-danger)' },
        ].map(stat => (
          <div key={stat.label} className="ad-card" style={{ padding: '1.25rem', borderRadius: '16px' }}>
            <span className="label-overline" style={{ marginBottom: '6px', display: 'block', color: 'var(--ad-text-secondary)' }}>{stat.label}</span>
            <span style={{ fontSize: '2rem', fontWeight: 800, color: stat.color, fontFamily: 'var(--font-mono)', lineHeight: 1 }}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '1.25rem' }}>
        <div className="ad-card" style={{ padding: '1.25rem', borderRadius: '16px' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--ad-text-primary)' }}>Device Fleet Inventory</h2>
          <table className="sp-table">
            <thead>
              <tr>
                <th>Device / Customer</th>
                <th>Serial Number</th>
                <th>Battery</th>
                <th>Connectivity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {devices.map(d => (
                <tr
                  key={d.id}
                  onClick={() => setSelectedId(d.id)}
                  className={selected?.id === d.id ? 'selected' : ''}
                  style={{ cursor: 'pointer' }}
                >
                  <td>
                    <span style={{ fontWeight: 600, color: 'var(--ad-text-primary)', display: 'block' }}>{d.id}</span>
                    <span style={{ fontSize: '11px', color: 'var(--ad-text-secondary)' }}>{d.customer}</span>
                  </td>
                  <td>
                    <span className="text-mono" style={{ fontSize: '12px', color: 'var(--ad-text-primary)' }}>{d.serialNumber}</span>
                  </td>
                  <td>
                    <span style={{
                      fontWeight: 700,
                      fontFamily: 'var(--font-mono)',
                      color: d.battery < 20 ? 'var(--color-status-danger)' : d.battery < 50 ? 'var(--color-status-warning)' : 'var(--color-status-clear)',
                    }}>
                      {d.battery}%
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <div className={`status-dot ${d.connectivity === 'connected' ? 'clear' : 'danger'}`} />
                      <span style={{ textTransform: 'capitalize', color: 'var(--ad-text-primary)' }}>{d.connectivity}</span>
                    </div>
                  </td>
                  <td>
                    <span className={badgeClass[d.status]}>{d.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="ad-card" style={{ padding: '1.25rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ borderBottom: '1px solid var(--ad-border)', paddingBottom: '0.75rem' }}>
            <span className="label-overline" style={{ color: 'var(--ad-text-secondary)' }}>{selected?.id}</span>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginTop: '2px', marginBottom: '2px', color: 'var(--ad-text-primary)' }}>
              {selected?.wearer}
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--ad-text-secondary)' }}>{selected?.customer}</p>
          </div>

          {[
            { icon: <Battery size={15} />, label: 'Battery Level', value: `${selected?.battery ?? 0}%` },
            { icon: <Wifi size={15} />, label: 'Connectivity', value: selected?.connectivity ?? 'disconnected' },
            { icon: <Radio size={15} />, label: 'Signal Strength', value: selected?.signal !== null && selected?.signal !== undefined ? `${selected.signal} dBm` : 'WiFi standby' },
            { icon: <Cpu size={15} />, label: 'Firmware Version', value: selected?.firmware ?? 'pending-setup' },
            { icon: <MapPin size={15} />, label: 'Last Location', value: selected?.location ?? 'Not assigned yet' },
            { icon: <RefreshCw size={15} />, label: 'Billing Status', value: selected?.billingStatus ?? 'pending' },
          ].map(row => (
            <div key={row.label} style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              padding: '8px 0',
              borderBottom: '1px solid var(--ad-border)',
              gap: '8px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: 'var(--ad-text-secondary)' }}>
                {row.icon}
                <span style={{ fontSize: '12px', color: 'var(--ad-text-secondary)' }}>{row.label}</span>
              </div>
              <span className="text-mono" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ad-text-primary)', textAlign: 'right', maxWidth: '180px' }}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
