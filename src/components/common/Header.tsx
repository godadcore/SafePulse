import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Shield, AlertTriangle, Radio, Play, RotateCcw, UserCheck, ShieldAlert, Cpu, X } from 'lucide-react';
import { UserRole } from '../../types';

export const Header: React.FC = () => {
  const { role, setRole, activeEmergency, triggerEmergency, resetDemoData, device, setDevice } = useAppState();
  const [showDemoTools, setShowDemoTools] = useState(false);

  const roles: { id: UserRole; label: string; icon: React.ReactNode }[] = [
    { id: 'caregiver', label: 'Caregiver', icon: <UserCheck size={14} /> },
    { id: 'operator', label: 'ARC Operator', icon: <ShieldAlert size={14} /> },
    { id: 'admin', label: 'Admin', icon: <Cpu size={14} /> }
  ];

  return (
    <header style={{
      height: 'var(--header-height)',
      backgroundColor: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1.75rem',
      position: 'sticky',
      top: 0,
      zIndex: 200,
      boxShadow: 'var(--shadow-xs)',
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '34px',
          height: '34px',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: activeEmergency ? 'var(--color-status-danger)' : 'var(--color-status-clear)',
          color: '#FFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: activeEmergency ? 'var(--shadow-emergency)' : 'var(--shadow-sm)',
          transition: 'background-color var(--duration-normal) var(--ease-standard)',
          flexShrink: 0,
        }}>
          <Shield size={20} strokeWidth={2} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              fontWeight: 800,
              fontSize: '1.0625rem',
              letterSpacing: '-0.03em',
              color: 'var(--text-primary)',
            }}>
              SAFEPULSE
            </span>
            <span style={{
              fontSize: '10px',
              fontWeight: 600,
              padding: '2px 7px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-tertiary)',
              letterSpacing: '0.05em',
              border: '1px solid var(--border-color)',
            }}>
              PROD
            </span>
          </div>
          <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', display: 'block', marginTop: '-1px' }}>
            Connected Safety &amp; Emergency Platform
          </span>
        </div>
      </div>

      {/* Role Switcher */}
      <div style={{
        display: 'flex',
        backgroundColor: 'var(--bg-subtle)',
        padding: '3px',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-color)',
        gap: '2px',
      }}>
        {roles.map(r => {
          const isActive = role === r.id;
          return (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '13px',
                fontWeight: isActive ? 600 : 500,
                color: isActive ? 'var(--text-primary)' : 'var(--text-tertiary)',
                backgroundColor: isActive ? 'var(--bg-surface)' : 'transparent',
                boxShadow: isActive ? 'var(--shadow-sm)' : 'none',
                transition: 'all var(--duration-fast) var(--ease-standard)',
              }}
            >
              {r.icon}
              <span>{r.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Wearer status pill */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '7px',
          fontSize: '13px', fontWeight: 500,
          color: 'var(--text-secondary)',
        }}>
          <div
            className={activeEmergency ? 'status-dot danger' : 'status-dot clear dot-pulse'}
          />
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{device.wearerName}</span>
        </div>

        <div style={{ width: '1px', height: '22px', backgroundColor: 'var(--border-color)' }} />

        {/* Simulator Toggle */}
        <button
          onClick={() => setShowDemoTools(!showDemoTools)}
          className="btn btn-secondary btn-sm"
          style={{
            backgroundColor: showDemoTools ? 'var(--color-status-info-bg)' : undefined,
            color: showDemoTools ? 'var(--color-status-info-dark)' : undefined,
            borderColor: showDemoTools ? 'var(--color-status-info-border)' : undefined,
          }}
        >
          <Play size={13} />
          Simulator
        </button>
      </div>

      {/* Demo Simulator Dropdown */}
      {showDemoTools && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setShowDemoTools(false)}
            style={{
              position: 'fixed', inset: 0,
              zIndex: 299,
            }}
          />
          <div
            className="animate-fade-in-up"
            style={{
              position: 'absolute',
              top: 'calc(var(--header-height) + 6px)',
              right: '1.75rem',
              width: '340px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              padding: '1.25rem',
              zIndex: 300,
            }}
          >
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: '10px',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center',
                gap: '7px', fontSize: '13px', fontWeight: 700,
                color: 'var(--text-primary)',
              }}>
                <Radio size={15} color="var(--color-status-info)" />
                Event Simulator
              </div>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setShowDemoTools(false)}
                style={{ padding: '4px', borderRadius: 'var(--radius-sm)' }}
              >
                <X size={16} />
              </button>
            </div>

            <p style={{
              fontSize: '12px', color: 'var(--text-tertiary)',
              marginBottom: '1rem', lineHeight: 1.5,
            }}>
              Simulate real hardware events to test escalation flows in real time.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <button
                className="btn btn-md"
                onClick={() => { triggerEmergency('fall'); setShowDemoTools(false); }}
                disabled={!!activeEmergency}
                style={{
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--color-status-danger-bg)',
                  border: '1px solid var(--color-status-danger-border)',
                  color: 'var(--color-status-danger-dark)',
                  width: '100%',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <AlertTriangle size={15} />
                  Simulate Fall Event
                </span>
                <span style={{ fontSize: '11px', opacity: 0.75 }}>TRIGGER →</span>
              </button>

              <button
                className="btn btn-md"
                onClick={() => { triggerEmergency('sos'); setShowDemoTools(false); }}
                disabled={!!activeEmergency}
                style={{
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--color-status-danger-bg)',
                  border: '1px solid var(--color-status-danger-border)',
                  color: 'var(--color-status-danger-dark)',
                  width: '100%',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                  <ShieldAlert size={15} />
                  Trigger SOS Button
                </span>
                <span style={{ fontSize: '11px', opacity: 0.75 }}>TRIGGER →</span>
              </button>

              <button
                className="btn btn-md"
                onClick={() => setDevice(prev => ({ ...prev, batteryLevelPercentage: 12 }))}
                style={{
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--color-status-warning-bg)',
                  border: '1px solid var(--color-status-warning-border)',
                  color: 'var(--color-status-warning-dark)',
                  width: '100%',
                }}
              >
                <span>Set Low Battery (12%)</span>
                <span style={{ fontSize: '11px', opacity: 0.75 }}>APPLY →</span>
              </button>

              <button
                className="btn btn-md"
                onClick={() => setDevice(prev => {
                  const nextConnectionType = prev.activeConnectionType === 'bluetooth'
                    ? 'wifi'
                    : prev.activeConnectionType === 'wifi'
                      ? 'offline'
                      : 'bluetooth';

                  return {
                    ...prev,
                    activeConnectionType: nextConnectionType,
                    connectivity: nextConnectionType === 'offline' ? 'disconnected' : 'connected'
                  };
                })}
                style={{
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-secondary)',
                  width: '100%',
                }}
              >
                <span>Toggle Device Connection</span>
                <span style={{ fontSize: '11px', opacity: 0.75 }}>
                  {device.activeConnectionType === 'bluetooth' ? 'SWITCH TO WIFI' : device.activeConnectionType === 'wifi' ? 'GO OFFLINE' : 'CONNECT BT'}
                </span>
              </button>

              <div className="divider" style={{ margin: '4px 0' }} />

              <button
                className="btn btn-ghost btn-sm"
                onClick={() => { resetDemoData(); setShowDemoTools(false); }}
                style={{ width: '100%', justifyContent: 'center', color: 'var(--text-tertiary)' }}
              >
                <RotateCcw size={13} />
                Reset All Demo Data
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
