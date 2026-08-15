import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { BatteryCharging, BatteryLow } from '@phosphor-icons/react';

export const BatteryCard: React.FC = () => {
  const { device } = useAppState();
  const percentage = device.batteryLevelPercentage;
  const isLow = percentage < 20;

  const barColor = isLow ? '#F59E0B' : '#10B981';
  const Icon = isLow ? BatteryLow : BatteryCharging;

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
        <Icon size={24} color={isLow ? '#F59E0B' : '#3B82F6'} weight="regular" />
        <span style={{ fontSize: '12px', color: '#6B7280', fontWeight: 500 }}>Battery</span>
      </div>

      <div>
        <div style={{ fontSize: '32px', fontWeight: 700, color: '#212529', lineHeight: 1.1 }}>
          {percentage}%
        </div>
        <span style={{ fontSize: '12px', color: isLow ? '#D97706' : '#6B7280', marginTop: '4px', display: 'block' }}>
          {isLow ? 'Charge required' : 'Normal level'}
        </span>
      </div>

      {/* Visual thin progress bar */}
      <div
        style={{
          width: '100%',
          height: '4px',
          backgroundColor: '#E9ECEF',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: barColor,
            borderRadius: '2px',
            transition: 'width 300ms ease',
          }}
        />
      </div>
    </div>
  );
};
