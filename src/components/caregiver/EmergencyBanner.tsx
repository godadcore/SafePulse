import React from 'react';
import { WarningCircle, ArrowRight } from '@phosphor-icons/react';

interface Props {
  onClick: () => void;
  alertType?: string;
}

export const EmergencyBanner: React.FC<Props> = ({ onClick, alertType = 'Fall Detected' }) => {
  return (
    <div
      onClick={onClick}
      style={{
        width: '100%',
        height: '48px',
        backgroundColor: '#DC2626',
        color: '#FFFFFF',
        fontWeight: 700,
        fontSize: '14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        borderRadius: '12px',
        cursor: 'pointer',
        marginBottom: '24px',
        boxShadow: '0 2px 8px rgba(220, 38, 38, 0.25)',
        transition: 'transform 150ms ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <WarningCircle size={20} color="#FFFFFF" weight="fill" />
        <span>Active Emergency ({alertType}) — Tap to view live response</span>
      </div>
      <ArrowRight size={18} color="#FFFFFF" weight="bold" />
    </div>
  );
};
