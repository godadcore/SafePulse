import React, { useMemo, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { AdminCustomerList } from './AdminCustomerList';
import { AdminDeviceInventory } from './AdminDeviceInventory';
import { AdminOnboardingView } from './AdminOnboardingView';
import { AdminBillingHealth } from './AdminBillingHealth';
import { CustomSelect } from '../common/CustomSelect';
import { House, Users, DeviceMobile, ShieldCheck, Gear, Bell, ChartLineUp, Radio } from '@phosphor-icons/react';
import { formatTimeUtc } from '../common/formatDate';

export const AdminPortal: React.FC = () => {
  const { customers, alerts, controlEvents, resetDemoData, simulateControlEvent } = useAppState();
  const [activeTab, setActiveTab] = useState<'overview' | 'customers' | 'devices' | 'onboarding' | 'billing' | 'settings'>('overview');
  const [regionFilter, setRegionFilter] = useState('all');

  const metrics = useMemo(() => {
    const activeCustomers = customers.filter(c => c.onboardingStatus === 'complete').length;
    const connectedDevices = customers.filter(c => !!c.deviceId).length;
    const attentionDevices = customers.filter(c => c.billingStatus === 'failed' || c.onboardingStatus !== 'complete').length;
    const activeSubscriptions = customers.filter(c => c.billingStatus === 'paid').length;
    const monthlyRevenue = customers.filter(c => c.billingStatus === 'paid').reduce((sum, c) => sum + c.monthlyFeeUsd, 0);
    const openIncidents = alerts.filter(a => a.status === 'active' || a.status === 'escalating' || a.status === 'acknowledged').length;
    return { activeCustomers, connectedDevices, attentionDevices, activeSubscriptions, monthlyRevenue, openIncidents };
  }, [customers, alerts]);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: House },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'devices', label: 'Hardware', icon: DeviceMobile },
    { id: 'onboarding', label: 'Onboarding', icon: ShieldCheck },
    { id: 'billing', label: 'Billing', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Gear },
  ] as const;

  const metricCards = [
    { label: 'Active Customers', value: metrics.activeCustomers.toLocaleString(), trend: '+8.4% from last month', icon: <Users size={18} />, tint: 'rgba(16,185,129,0.12)', iconColor: '#10B981' },
    { label: 'Connected Devices', value: metrics.connectedDevices.toLocaleString(), trend: 'Hardware online now', icon: <DeviceMobile size={18} />, tint: 'rgba(59,130,246,0.12)', iconColor: '#3B82F6' },
    { label: 'Needs Attention', value: metrics.attentionDevices.toLocaleString(), trend: `${controlEvents.length} control events today`, icon: <Bell size={18} />, tint: 'rgba(245,158,11,0.14)', iconColor: '#F59E0B' },
    { label: 'Open Incidents', value: metrics.openIncidents.toLocaleString(), trend: 'ARC monitoring active', icon: <Bell size={18} />, tint: 'rgba(220,38,38,0.12)', iconColor: '#DC2626' },
    { label: 'Active Subscriptions', value: metrics.activeSubscriptions.toLocaleString(), trend: 'Paid accounts', icon: <ShieldCheck size={18} />, tint: 'rgba(16,185,129,0.12)', iconColor: '#10B981' },
    { label: 'Monthly Revenue', value: `₦${metrics.monthlyRevenue.toFixed(0)}`, trend: 'Recurring monthly revenue', icon: <ChartLineUp size={18} />, tint: 'rgba(124,58,237,0.12)', iconColor: '#7C3AED' },
  ];

  return (
    <div className="admin-portal-root" style={{ minHeight: '100vh' }}>
      <header style={{ position: 'sticky', top: 0, zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 'var(--header-height)', padding: '0 40px', background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(14px)', borderBottom: '1px solid var(--ad-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: 'linear-gradient(135deg, #0F172A, #334155)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <House size={20} />
          </div>
          <div>
            <div style={{ fontWeight: 800, color: 'var(--ad-text-primary)' }}>SafePulse Admin</div>
            <div style={{ fontSize: 12, color: 'var(--ad-text-secondary)' }}>Fleet, Customers & Hardware</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--ad-text-secondary)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Radio size={14} weight="fill" color="var(--color-status-clear)" /> Live sync</span>
          <span>Logged in as SuperAdmin: Babajide Adeleke</span>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '260px minmax(0, 1fr)', gap: 16, padding: 16 }}>
        <aside className="ad-card" style={{ padding: 24, minHeight: 'calc(100vh - 96px)' }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`ad-nav-pill ${isActive ? 'active' : 'inactive'}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--ad-border)' }}>
            <div className="label-overline" style={{ marginBottom: 8 }}>Platform Actions</div>
            <button className="btn btn-secondary btn-sm" style={{ width: '100%', borderRadius: 9999, marginBottom: 8 }} onClick={() => simulateControlEvent('gps_update', { title: 'Admin sync ping', detail: 'Admin portal issued a control-layer status ping.' })}>
              Issue Sync Ping
            </button>
            <button
              className="btn btn-clear btn-sm"
              style={{ width: '100%', borderRadius: 9999 }}
              onClick={() => {
                const ok = window.confirm('Reset demo data? This will restore the mock SafePulse admin state.');
                if (ok) resetDemoData();
              }}
            >
              Reset Demo Data
            </button>
          </div>
        </aside>

        <main style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
          {activeTab === 'overview' && (
            <>
              <div className="overview-section" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}>
                {metricCards.map(card => (
                  <div key={card.label} className="metric-card">
                    <div className="icon-badge" style={{ background: card.tint }}>
                      <span style={{ color: card.iconColor, display: 'inline-flex' }}>{card.icon}</span>
                    </div>
                    <div className="metric-label" style={{ color: '#6B7280' }}>{card.label}</div>
                    <div className="metric-value" style={{ color: '#111827' }}>{card.value}</div>
                    <div className="metric-trend" style={{ color: '#059669' }}>{card.trend}</div>
                  </div>
                ))}
              </div>

              <div className="overview-section" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.4fr) minmax(320px, 0.6fr)', gap: 16 }}>
                <div className="ad-card" style={{ borderRadius: 16, padding: 24 }}>
                  <div className="section-header" style={{ marginBottom: 16 }}>
                    <h2>Customer & Fleet Overview</h2>
                    <div style={{ width: 220 }}>
                      <CustomSelect
                        value={regionFilter}
                        onChange={setRegionFilter}
                        options={[
                          { value: 'all', label: 'All Regions' },
                          { value: 'lagos', label: 'Lagos' },
                          { value: 'abuja', label: 'Abuja' },
                          { value: 'port-harcourt', label: 'Port Harcourt' },
                        ]}
                      />
                    </div>
                  </div>
                  <AdminCustomerList />
                </div>
                <div className="ad-card" style={{ borderRadius: 16, padding: 24 }}>
                  <div className="section-header"><h2>Control Events</h2></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {controlEvents.slice(0, 6).map(evt => (
                      <div key={evt.id} className="ad-card" style={{ padding: 12, borderRadius: 12, background: '#F8FAFC', boxShadow: 'none' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                          <div style={{ fontWeight: 700, color: 'var(--ad-text-primary)' }}>{evt.title}</div>
                          <div style={{ fontSize: 11, color: 'var(--ad-text-secondary)' }}>{formatTimeUtc(evt.timestamp)}</div>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--ad-text-secondary)', marginTop: 4 }}>{evt.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'customers' && <AdminCustomerList />}
          {activeTab === 'devices' && <AdminDeviceInventory />}
          {activeTab === 'onboarding' && <AdminOnboardingView />}
          {activeTab === 'billing' && <AdminBillingHealth />}

          {activeTab === 'settings' && (
            <div className="ad-card animate-fade-in-up overview-section" style={{ borderRadius: 16, padding: 24 }}>
              <div className="section-header" style={{ marginBottom: 18 }}>
                <h2>Platform Settings</h2>
              </div>
              <form style={{ display: 'grid', gap: 18, maxWidth: 760 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
                  <div>
                    <label className="label-overline" style={{ display: 'block', marginBottom: 8, color: 'var(--ad-text-secondary)' }}>Monthly Subscription - Standard</label>
                    <input className="sp-input" defaultValue="₦15,000 / mo" style={{ color: 'var(--ad-text-primary)', borderRadius: 12, border: '1px solid var(--ad-border)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85)' }} />
                  </div>
                  <div>
                    <label className="label-overline" style={{ display: 'block', marginBottom: 8, color: 'var(--ad-text-secondary)' }}>Monthly Subscription - Starter</label>
                    <input className="sp-input" defaultValue="₦5,000 / mo" style={{ color: 'var(--ad-text-primary)', borderRadius: 12, border: '1px solid var(--ad-border)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.85)' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', borderTop: '1px solid var(--ad-border)', paddingTop: 18 }}>
                  <button type="button" className="btn btn-primary btn-sm" style={{ borderRadius: 9999 }} onClick={() => simulateControlEvent('device_online', { title: 'Settings saved', detail: 'Admin settings were updated successfully.', severity: 'info' })}>
                    Save Settings
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" style={{ borderRadius: 9999 }} onClick={resetDemoData}>
                    Reset Demo Data
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" style={{ borderRadius: 9999, color: 'var(--color-status-info)' }} onClick={() => simulateControlEvent('resolved', { title: 'Billing schema previewed', detail: 'Billing pricing schema preview opened from settings.' })}>
                    Preview Billing Schema
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
