import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { WifiHigh, Radio } from '@phosphor-icons/react';

export const SignalCard: React.FC = () => {
  const { device } = useAppState();
  const activeConnectionType = device.connectivity === 'connected' ? device.activeConnectionType : 'offline';
  const isConnected = activeConnectionType !== 'offline';
  const connectionName = activeConnectionType === 'bluetooth' ? 'Bluetooth' : activeConnectionType === 'wifi' ? 'WiFi' : 'Offline';
  const signalLabel = activeConnectionType === 'wifi' ? 'WiFi signal' : 'Link signal';

  return (
    <div
      className="cg-card"
      style={{
        gridColumn: 'span 1',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '160px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <WifiHigh size={24} color={isConnected ? '#3B82F6' : '#F59E0B'} weight="regular" />
        <span
          style={{
            fontSize: '11px',
            fontWeight: 600,
            color: isConnected ? '#059669' : '#D97706',
            backgroundColor: isConnected ? '#ECFDF5' : '#FFFBEB',
            padding: '2px 8px',
            borderRadius: '9999px',
            border: `1px solid ${isConnected ? '#A7F3D0' : '#FDE68A'}`,
          }}
        >
          {isConnected ? 'Connected' : 'Searching'}
        </span>
      </div>

      <div>
        <div style={{ fontSize: '15px', fontWeight: 700, color: '#212529', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Radio size={16} color="#6B7280" />
          <span>{connectionName}</span>
        </div>
        <span style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px', display: 'block', fontFamily: 'monospace' }}>
          {signalLabel}: {device.signalStrengthDbm} dBm
        </span>
      </div>

      <div style={{ fontSize: '11px', color: '#9CA3AF' }}>
        Hardware active
      </div>
    </div>
  );
};
