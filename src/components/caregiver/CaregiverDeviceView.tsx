import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import {
  Lightning, BatteryCharging, WifiHigh, Clock, ArrowsClockwise,
  Bluetooth
} from '@phosphor-icons/react';

export const CaregiverDeviceView: React.FC = () => {
  const { device, setDevice } = useAppState();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handlePingDevice = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setDevice(prev => ({
        ...prev,
        lastHeartbeat: new Date().toISOString(),
        batteryLevelPercentage: Math.max(10, prev.batteryLevelPercentage - 1),
      }));
      setIsRefreshing(false);
    }, 1200);
  };

  const statCardStyle = {
    background: '#F9FAFB',
    border: '1px solid #E9ECEF',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '12px',
  };

  const labelStyle = {
    fontSize: '10px',
    fontWeight: 700,
    color: '#9CA3AF',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
  };

  const valueStyle = {
    fontSize: '28px',
    fontWeight: 700,
    color: '#111827',
  };

  return (
    <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* Page Header */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#111827', margin: '0 0 4px 0' }}>Device Status</h2>
        <p style={{ fontSize: '13px', color: '#6B7280', margin: 0 }}>
          Real-time hardware status and telemetry for {device.wearerName}'s SafePulse watch.
        </p>
      </div>

      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E9ECEF',
        borderRadius: '16px',
        padding: '32px',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
              SafePulse Wearable — {device.wearerName}
            </h2>
          </div>

          <button
            onClick={handlePingDevice}
            disabled={isRefreshing}
            style={{
              backgroundColor: '#F3F4F6',
              color: '#374151',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: isRefreshing ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <ArrowsClockwise size={16} weight="bold" className={isRefreshing ? 'spin-icon' : ''} />
            {isRefreshing ? 'Pinging...' : 'Ping Device'}
          </button>
        </div>

        {/* Health Metric Tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
          {/* Power State */}
          <div style={statCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={labelStyle}>Power State</span>
              <Lightning size={16} color={device.powerState === 'on' ? '#10B981' : '#DC2626'} weight="fill" />
            </div>
            <span style={valueStyle}>{device.powerState === 'on' ? 'On' : 'Off'}</span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>Hardware active</span>
          </div>

          {/* Battery */}
          <div style={statCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={labelStyle}>Battery Level</span>
              <BatteryCharging size={16} color={device.batteryLevelPercentage < 20 ? '#DC2626' : '#3B82F6'} weight="fill" />
            </div>
            <span style={valueStyle}>{device.batteryLevelPercentage}%</span>
            <div style={{ height: '6px', background: '#E9ECEF', borderRadius: '3px', overflow: 'hidden', marginTop: '-4px' }}>
              <div style={{
                height: '100%',
                width: `${device.batteryLevelPercentage}%`,
                background: device.batteryLevelPercentage < 20 ? '#DC2626' : '#3B82F6',
                borderRadius: '3px',
                transition: 'width 1s ease',
              }} />
            </div>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>
              {device.batteryLevelPercentage < 20 ? 'Requires charge' : 'Optimal power level'}
            </span>
          </div>

          {/* WiFi */}
          <div style={statCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={labelStyle}>WiFi Connection</span>
              <WifiHigh size={16} color={'#10B981'} weight="fill" />
            </div>
            <span style={valueStyle}>Connected</span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>
              Backup / extended-range connection
            </span>
          </div>

          {/* Bluetooth */}
          <div style={statCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={labelStyle}>Bluetooth Link</span>
              <Bluetooth size={16} color={'#3B82F6'} weight="fill" />
            </div>
            <span style={valueStyle}>Active</span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>
              Primary link to device
            </span>
          </div>

          {/* Last Check-in */}
          <div style={statCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={labelStyle}>Last Check-in</span>
              <Clock size={16} color="#9CA3AF" weight="bold" />
            </div>
            <span style={{ ...valueStyle, fontSize: '24px' }}>
              {new Date(device.lastHeartbeat).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>Heartbeat active</span>
          </div>
        </div>

        {/* Telemetry Table */}
        <div>
          <h3 style={{ fontSize: '14px', fontWeight: 600, color: '#111827', marginBottom: '16px', marginTop: 0 }}>Device Telemetry & Specs</h3>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { label: 'Device Identifier', value: device.id },
              { label: 'Hardware Serial Number', value: device.serialNumber },
              { label: 'SIM ICCID Identifier', value: device.simId },
              { label: 'Firmware Build', value: device.firmwareVersion },
              { label: 'GPS Receiver Status', value: 'High Precision 3D Fix (4m accuracy)' },
              { label: 'Accelerometric Fall Sensor', value: 'Active (3-axis high sensitivity)' },
            ].map((row, i, arr) => (
              <div
                key={row.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: i === arr.length - 1 ? 'none' : '1px solid #F3F4F6',
                }}
              >
                <span style={{ fontSize: '14px', color: '#6B7280' }}>{row.label}</span>
                <span style={{ fontSize: '14px', fontWeight: 500, color: '#111827' }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
          .spin-icon {
            animation: spin 1s linear infinite;
          }
        `}
      </style>
    </div>
  );
};
