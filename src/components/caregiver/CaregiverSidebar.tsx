import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { SquaresFour, Bell, MapPin, Users, DeviceMobile, Gear, CreditCard, ChatCircle } from '@phosphor-icons/react';

interface Props {
  activeTab: string;
  onNavigateTab: (tab: string) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const CaregiverSidebar: React.FC<Props> = ({ activeTab, onNavigateTab, isOpen = false, onClose }) => {
  const { activeEmergency } = useAppState();
  const isEmergency = Boolean(activeEmergency);

  const mainNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: SquaresFour },
    { id: 'alerts', label: 'Alert History', icon: Bell },
    { id: 'location', label: 'Location Map', icon: MapPin },
    { id: 'contacts', label: 'Emergency Contacts', icon: Users },
    { id: 'device', label: 'Device Status', icon: DeviceMobile },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`cg-sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      {/* Sidebar / Drawer */}
      <aside
        className={`cg-sidebar ${isOpen ? 'open' : ''}`}
        style={{
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid #E9ECEF',
          padding: '24px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          zIndex: 900,
          pointerEvents: isEmergency ? 'none' : 'auto',
          opacity: isEmergency ? 0.4 : 1,
        }}
      >
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigateTab(item.id);
                  if (onClose) onClose();
                }}
                disabled={isEmergency}
                className={`cg-nav-pill ${isActive ? 'active' : 'inactive'}`}
              >
                <Icon size={18} weight="regular" color={isActive ? '#3B82F6' : '#9CA3AF'} />
                <span className="cg-sidebar-label">{item.label}</span>
              </button>
            );
          })}

          {/* Divider */}
          <div style={{ height: '1px', backgroundColor: '#E9ECEF', margin: '12px 0' }} />

          {/* Subscription */}
          <button
            onClick={() => {
              onNavigateTab('subscription');
              if (onClose) onClose();
            }}
            disabled={isEmergency}
            className={`cg-nav-pill ${activeTab === 'subscription' ? 'active' : 'inactive'}`}
          >
            <CreditCard size={18} weight="regular" color={activeTab === 'subscription' ? '#3B82F6' : '#9CA3AF'} />
            <span className="cg-sidebar-label">Subscription</span>
          </button>

          {/* Settings */}
          <button
            onClick={() => {
              onNavigateTab('settings');
              if (onClose) onClose();
            }}
            disabled={isEmergency}
            className={`cg-nav-pill ${activeTab === 'settings' ? 'active' : 'inactive'}`}
          >
            <Gear size={18} weight="regular" color={activeTab === 'settings' ? '#3B82F6' : '#9CA3AF'} />
            <span className="cg-sidebar-label">Settings</span>
          </button>

          {/* Help & Support */}
          <button
            onClick={() => {
              onNavigateTab('support');
              if (onClose) onClose();
            }}
            disabled={isEmergency}
            className={`cg-nav-pill ${activeTab === 'support' ? 'active' : 'inactive'}`}
          >
            <ChatCircle size={18} weight="regular" color={activeTab === 'support' ? '#3B82F6' : '#9CA3AF'} />
            <span className="cg-sidebar-label">Help & Support</span>
          </button>
        </nav>
      </aside>
    </>
  );
};
