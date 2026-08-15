import React from 'react';
import { createPortal } from 'react-dom';
import { useAppState } from '../../context/AppStateContext';
import { useOverlay } from '../../context/OverlayContext';
import { Shield, SignOut, Gear, CaretDown, List } from '@phosphor-icons/react';
import { Avatar } from '../common/Avatar';

interface Props {
  elapsedTime?: string;
  onNavigateTab?: (tab: string) => void;
  onToggleSidebar?: () => void;
}

export const CaregiverHeader: React.FC<Props> = ({ elapsedTime = '00:00', onNavigateTab, onToggleSidebar }) => {
  const { activeEmergency, signOutCaregiver } = useAppState();
  const { isOpen, openOverlay, closeOverlay } = useOverlay();
  const dropdownOpen = isOpen('profileDropdown');

  const toggleDropdown = () => dropdownOpen ? closeOverlay() : openOverlay('profileDropdown');

  const isEmergency = Boolean(activeEmergency);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '64px',
        backgroundColor: isEmergency ? '#DC2626' : '#FFFFFF',
        borderBottom: `1px solid ${isEmergency ? '#B91C1C' : '#E9ECEF'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
        zIndex: 1000,
        transition: 'background-color 300ms ease',
      }}
    >
      {/* Left: Hamburger (mobile) + SafePulse Logo + Wordmark */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          className="cg-mobile-only"
          onClick={onToggleSidebar}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            display: 'none', // Handled via CSS media query
            color: isEmergency ? '#FFFFFF' : '#374151',
          }}
        >
          <List size={22} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: isEmergency ? '#FFFFFF' : '#3B82F6',
              color: isEmergency ? '#DC2626' : '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
            }}
          >
            <Shield size={20} weight="fill" />
          </div>
          <span
            style={{
              fontSize: '18px',
              fontWeight: 800,
              color: isEmergency ? '#FFFFFF' : '#212529',
              letterSpacing: '-0.02em',
            }}
          >
            SafePulse
          </span>
        </div>
      </div>

      {/* Center: Active Emergency Indicator if active */}
      {isEmergency && (
        <div className="cg-desktop-only" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#FFFFFF' }}>
          <div
            className="animate-header-dot-pulse"
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
            }}
          />
          <span style={{ fontSize: '15px', fontWeight: 700 }}>Active Emergency</span>
          <span style={{ fontSize: '14px', fontFamily: 'monospace', opacity: 0.9 }}>{elapsedTime}</span>
        </div>
      )}

      {/* Right: Avatar + Name Dropdown */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', position: 'relative' }}>
        {!isEmergency && (
          <span style={{ fontSize: '14px', fontWeight: 500, color: '#374151' }} className="cg-desktop-only">
            Emmanuel Okafor
          </span>
        )}
        <button
          onClick={toggleDropdown}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          <Avatar name="Emmanuel Okafor" size="md" style={{ border: '2px solid #E9ECEF' }} />
          <CaretDown size={14} color={isEmergency ? '#FFFFFF' : '#9CA3AF'} />
        </button>

        {/* Dropdown Menu */}
        {dropdownOpen && createPortal(
            <>
              <div
                onMouseDown={closeOverlay}
                style={{ position: 'fixed', inset: 0, zIndex: 900, background: 'transparent' }}
              />
              <div
                style={{
                  position: 'fixed',
                  top: '68px',
                  right: '40px',
                  width: '240px',
                  minWidth: '240px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E9ECEF',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  padding: '8px',
                  zIndex: 950,
                }}
              >
                <div
                  className="dropdown-user-info"
                  style={{
                    padding: '12px 16px',
                    maxWidth: '100%',
                    backgroundColor: '#F9FAFB',
                    borderRadius: '8px',
                    marginBottom: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxSizing: 'border-box',
                  }}
                >
                  <Avatar name="Emmanuel Okafor" size="md" />
                  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>Emmanuel Okafor</span>
                    <span className="dropdown-user-email" style={{ fontSize: '12px', color: '#6B7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '220px' }}>
                      emmanuel.okafor@example.ng
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onNavigateTab?.('settings');
                    closeOverlay();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '13px',
                    color: '#374151',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    borderRadius: '6px',
                    transition: 'background-color 150ms ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F3F4F6')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <Gear size={16} />
                  Settings
                </button>

                <div style={{ height: '1px', backgroundColor: '#F3F4F6', margin: '4px 0' }} />

                <button
                  onClick={() => {
                    closeOverlay();
                    signOutCaregiver();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '13px',
                    color: '#DC2626',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    borderRadius: '6px',
                    transition: 'background-color 150ms ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#FEF2F2')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <SignOut size={16} />
                  Log out
                </button>
              </div>
            </>,
            document.body
          )}
      </div>

      {/* Inline animation keyframes for emergency header pulse */}
      <style>
        {`
          @keyframes headerDotPulse {
            0% { transform: scale(0.95); opacity: 0.8; }
            50% { transform: scale(1.1); opacity: 1; box-shadow: 0 0 8px rgba(255,255,255,0.8); }
            100% { transform: scale(0.95); opacity: 0.8; }
          }
          .animate-header-dot-pulse {
            animation: headerDotPulse 1.5s infinite ease-in-out;
          }
        `}
      </style>
    </header>
  );
};
