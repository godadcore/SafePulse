import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ShieldCheck, Bluetooth, WifiHigh } from '@phosphor-icons/react';
import { formatTimeUtc } from '../common/formatDate';

export const PremiumStatusCard: React.FC = () => {
  const { device, activeEmergency } = useAppState();
  const isEmergency = Boolean(activeEmergency);

  const containerBorder = isEmergency ? '2px solid #DC2626' : '1px solid #E9ECEF';
  const containerBg = isEmergency ? '#FFF5F5' : '#FFFFFF';

  const circleColor = isEmergency ? 'rgba(220,38,38,0.06)' : 'rgba(16,185,129,0.07)';
  const circleColor2 = isEmergency ? 'rgba(220,38,38,0.05)' : 'rgba(16,185,129,0.05)';

  const badgeBg = isEmergency ? '#FEE2E2' : '#ECFDF5';
  const badgeBorder = isEmergency ? '1px solid #FECACA' : '1px solid #D1FAE5';
  const badgeDot = isEmergency ? '#DC2626' : '#10B981';
  const badgeText = isEmergency ? 'Emergency Active' : 'Protected & Verified';
  const badgeColor = isEmergency ? '#DC2626' : '#059669';

  const descColor = isEmergency ? '#DC2626' : '#6B7280';
  const descText = isEmergency
    ? (activeEmergency?.type === 'fall' ? 'Fall detected - Emergency contacts being notified' : 'SOS activated - Emergency contacts being notified')
    : 'Her device is connected and everything is working normally.';

  const activeConnectionType = device.connectivity === 'connected' ? device.activeConnectionType : 'offline';
  const btConnected = activeConnectionType === 'bluetooth';
  const wifiConnected = activeConnectionType === 'wifi';
  const isOnline = activeConnectionType !== 'offline';

  return (
    <div
      style={{
        gridColumn: 'span 4',
        background: containerBg,
        border: containerBorder,
        borderRadius: '20px',
        padding: '40px',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 300ms ease',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-80px',
          right: '-80px',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${circleColor} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${circleColor2} 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <ShieldCheck
        size={120}
        color={isEmergency ? '#DC2626' : '#10B981'}
        weight="fill"
        style={{
          opacity: 0.08,
          position: 'absolute',
          right: '40px',
          bottom: '-10px',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '80%' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: badgeBg,
            border: badgeBorder,
            borderRadius: '9999px',
            padding: '5px 14px',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: badgeDot,
              animation: isEmergency ? 'pulse-dot-fast 1s infinite' : 'pulse-dot 2s infinite',
            }}
          />
          <span style={{ fontSize: '12px', fontWeight: 600, color: badgeColor, letterSpacing: '0.02em' }}>
            {badgeText}
          </span>
        </div>

        <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#111827', lineHeight: 1.1, letterSpacing: '-0.02em', margin: '0 0 10px 0' }}>
          {device.wearerName}
        </h1>

        <p style={{ fontSize: '15px', color: descColor, lineHeight: 1.5, margin: '0 0 28px 0', fontWeight: isEmergency ? 600 : 400 }}>
          {descText}
        </p>

        <div style={{ display: 'flex', gap: '32px' }}>
          <div>
            <div style={{ fontSize: '10px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '4px' }}>
              Battery
            </div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#111827' }}>
              {device.batteryLevelPercentage}%
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '4px' }}>
              Link
            </div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#111827' }}>
              {activeConnectionType === 'bluetooth' ? 'Bluetooth' : activeConnectionType === 'wifi' ? 'WiFi' : 'Offline'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '10px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '4px' }}>
              Last Seen
            </div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: '#111827' }}>
              {formatTimeUtc(device.lastHeartbeat)}
            </div>
          </div>
        </div>

        {isOnline ? (
          <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
            <div className="conn-pill">
              <Bluetooth size={11} weight="fill" color={btConnected ? '#10B981' : '#9CA3AF'} />
              Bluetooth - {btConnected ? 'Active' : 'Standby'}
            </div>
            <div className="conn-pill">
              <WifiHigh size={11} weight="fill" color={wifiConnected ? '#10B981' : '#9CA3AF'} />
              WiFi - {wifiConnected ? 'Active' : 'Standby'}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '16px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#9CA3AF' }} />
            <span style={{ fontSize: '11px', color: '#6B7280' }}>
              Device Offline - last seen {formatTimeUtc(device.lastHeartbeat)}
            </span>
          </div>
        )}
      </div>

      <style>
        {`
          @keyframes pulse-dot {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.5); opacity: 0.6; }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes pulse-dot-fast {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.5); opacity: 0.6; }
            100% { transform: scale(1); opacity: 1; }
          }
          .conn-pill {
            background: #F3F4F6;
            border: 1px solid #E9ECEF;
            border-radius: 9999px;
            padding: 4px 12px;
            font-size: 11px;
            color: #374151;
            display: flex;
            align-items: center;
            gap: 6px;
          }
        `}
      </style>
    </div>
  );
};
