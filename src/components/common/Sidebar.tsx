import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { LayoutDashboard, AlertCircle, MapPin, Users, Cpu, Settings, ShieldAlert, FileText, UserCheck } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { role, activeEmergency, alerts } = useAppState();

  const activeAlertCount = alerts.filter(a => a.status === 'active' || a.status === 'escalating').length;

  const caregiverNav: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={17} /> },
    {
      id: 'alerts',
      label: 'Alert History',
      icon: <AlertCircle size={17} />,
      badge: activeAlertCount > 0 ? activeAlertCount : undefined
    },
    { id: 'location', label: 'Location Map', icon: <MapPin size={17} /> },
    { id: 'contacts', label: 'Emergency Contacts', icon: <Users size={17} /> },
    { id: 'device', label: 'Device Status', icon: <Cpu size={17} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={17} /> }
  ];

  const operatorNav: NavItem[] = [
    {
      id: 'alert_center',
      label: 'Alert Center',
      icon: <ShieldAlert size={17} />,
      badge: activeAlertCount > 0 ? activeAlertCount : undefined
    },
    { id: 'alert_history', label: 'Alert History Log', icon: <FileText size={17} /> },
    { id: 'customer_lookup', label: 'Customer Directory', icon: <UserCheck size={17} /> }
  ];

  const adminNav: NavItem[] = [
    { id: 'customers', label: 'Customers', icon: <UserCheck size={17} /> },
    { id: 'devices', label: 'Device Inventory', icon: <Cpu size={17} /> },
    { id: 'onboarding', label: 'Onboarding', icon: <FileText size={17} /> },
    { id: 'billing', label: 'Billing Health', icon: <LayoutDashboard size={17} /> },
    { id: 'settings', label: 'Platform Settings', icon: <Settings size={17} /> }
  ];

  const navItems = role === 'caregiver' ? caregiverNav : role === 'operator' ? operatorNav : adminNav;

  const roleLabel = {
    caregiver: 'Caregiver Portal',
    operator: 'ARC Monitoring',
    admin: 'Admin Operations',
  }[role];

  return (
    <aside style={{
      width: 'var(--sidebar-width)',
      backgroundColor: 'var(--bg-surface)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '1rem 0.625rem',
      minHeight: 'calc(100vh - var(--header-height))',
      flexShrink: 0,
    }}>
      <div>
        {/* Role Label */}
        <div style={{
          padding: '0 0.625rem 0.75rem',
          marginBottom: '0.5rem',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <span className="label-overline">{roleLabel}</span>
        </div>

        {/* Emergency Alert Banner */}
        {activeEmergency && role === 'caregiver' && (
          <div
            onClick={() => setActiveTab('dashboard')}
            className="emergency-pulse-active"
            style={{
              margin: '0 0.25rem 0.75rem',
              padding: '10px 12px',
              backgroundColor: 'var(--color-status-danger-bg)',
              border: '1px solid var(--color-status-danger-border)',
              borderRadius: 'var(--radius-sm)',
              cursor: 'pointer',
            }}
          >
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              color: 'var(--color-status-danger-dark)',
              fontWeight: 700, fontSize: '12px', marginBottom: '2px',
            }}>
              <AlertCircle size={13} />
              ACTIVE EMERGENCY
            </div>
            <p style={{ fontSize: '11px', color: 'var(--color-status-danger-dark)', lineHeight: 1.4 }}>
              {activeEmergency.type.toUpperCase()} — {activeEmergency.wearerName}
            </p>
          </div>
        )}

        {/* Nav Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`sidebar-nav-item${isActive ? ' active' : ''}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span style={{
                    backgroundColor: 'var(--color-status-danger)',
                    color: '#FFF',
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '1px 7px',
                    borderRadius: 'var(--radius-full)',
                  }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Status */}
      <div style={{
        padding: '0.75rem 0.625rem',
        borderTop: '1px solid var(--border-color)',
        fontSize: '12px',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          marginBottom: '3px',
        }}>
          <div className="status-dot clear dot-pulse" />
          <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>System Operational</span>
        </div>
        <span className="text-mono" style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>
          SafePulse API v2.4 • SLA 99.99%
        </span>
      </div>
    </aside>
  );
};
