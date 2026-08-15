import React, { useState } from 'react';
import { UserRole } from '../../types';
import { UserCheck, ShieldAlert, Cpu, HeartHandshake, Shield, Sparkles } from 'lucide-react';

interface Props {
  currentPortal: UserRole;
  onSelectPortal: (portal: UserRole) => void;
}

export const PortalSwitcherHeader: React.FC<Props> = ({ currentPortal, onSelectPortal }) => {
  const portals: { id: UserRole; label: string; badge: string; icon: React.ReactNode }[] = [
    {
      id: 'caregiver',
      label: 'Caregiver Portal',
      badge: 'Family & Loved Ones',
      icon: <UserCheck size={15} />
    },
    {
      id: 'operator',
      label: 'ARC Operator Console',
      badge: '24/7 Monitoring',
      icon: <ShieldAlert size={15} />
    },
    {
      id: 'admin',
      label: 'Admin Fleet Portal',
      badge: 'Operations & Billing',
      icon: <Cpu size={15} />
    }
  ];

  return (
    <div
      style={{
        backgroundColor: '#0A0F17',
        borderBottom: '1px solid #1E293B',
        padding: '6px 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#FFFFFF',
        zIndex: 300,
        position: 'relative'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', color: '#94A3B8' }}>
        <Sparkles size={13} color="#2DD4BF" />
        <span>SAFEPULSE MULTI-APP ENVIRONMENT:</span>
      </div>

      <div style={{ display: 'flex', gap: '6px' }}>
        {portals.map(p => {
          const isActive = currentPortal === p.id;
          return (
            <button
              key={p.id}
              onClick={() => onSelectPortal(p.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '12px',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#FFFFFF' : '#94A3B8',
                backgroundColor: isActive ? 'rgba(45, 212, 191, 0.15)' : 'transparent',
                border: isActive ? '1px solid rgba(45, 212, 191, 0.4)' : '1px solid transparent',
                transition: 'all var(--duration-fast)'
              }}
            >
              {p.icon}
              <span>{p.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
