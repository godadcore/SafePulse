import React, { useState, useEffect } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ShieldCheck, AlertTriangle, AlertCircle, Wifi, BatteryCharging, Radio, Clock, UserCheck } from 'lucide-react';

function useElapsedTime(startTime: string | null): string {
  const [elapsed, setElapsed] = useState('');

  useEffect(() => {
    if (!startTime) { setElapsed(''); return; }

    const update = () => {
      const diffMs = Date.now() - new Date(startTime).getTime();
      const totalSecs = Math.floor(diffMs / 1000);
      const mins = Math.floor(totalSecs / 60);
      const secs = totalSecs % 60;
      setElapsed(mins > 0 ? `${mins}m ${secs}s` : `${secs}s`);
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [startTime]);

  return elapsed;
}

export const StatusHero: React.FC = () => {
  const { activeEmergency, device } = useAppState();
  const elapsed = useElapsedTime(activeEmergency?.triggeredAt ?? null);

  const isWarning = !activeEmergency && (
    device.batteryLevelPercentage < 20 ||
    device.powerState === 'off' ||
    device.connectivity === 'disconnected'
  );

  if (activeEmergency) {
    return (
      <div
        className="premium-card emergency-pulse-active animate-fade-in-up"
        style={{
          background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(185, 28, 28, 0.3))',
          borderColor: 'rgba(239, 68, 68, 0.4)',
          borderWidth: '2px',
          padding: '2rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-status-danger)',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              boxShadow: '0 0 24px rgba(239, 68, 68, 0.6)',
            }}>
              <AlertCircle size={32} strokeWidth={2.5} />
            </div>

            <div>
              <span className="badge badge-danger" style={{ marginBottom: '8px', padding: '6px 12px', fontSize: '12px' }}>
                <span className="status-dot danger dot-pulse" /> Emergency Alert Active
              </span>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#FFF', marginBottom: '4px', letterSpacing: '-0.02em' }}>
                {activeEmergency.type === 'fall' ? 'Fall Detected — Checking on Mama Ngozi' : 'SOS Pressed by Mama Ngozi Okafor'}
              </h2>
              <p style={{ fontSize: '15px', color: 'rgba(255, 255, 255, 0.85)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                📍 <strong>14 Saka Tinubu Street, Victoria Island, Lagos</strong>
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'var(--color-status-danger)',
              color: '#FFF',
              padding: '8px 16px',
              borderRadius: 'var(--radius-full)',
              fontSize: '15px',
              fontWeight: 800,
              fontFamily: 'var(--font-mono)',
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.4)'
            }}>
              <Clock size={16} />
              {elapsed} elapsed
            </div>
            <span style={{
              fontSize: '13px',
              fontWeight: 700,
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: '#FFF',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(8px)'
            }}>
              Escalation Step {activeEmergency.currentEscalationStep}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (isWarning) {
    return (
      <div
        className="premium-card animate-fade-in-up"
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(180, 83, 9, 0.2))',
          borderColor: 'rgba(245, 158, 11, 0.3)',
          padding: '2rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
          <div style={{
            width: '60px', height: '60px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-status-warning)',
            color: '#FFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)',
          }}>
            <AlertTriangle size={30} strokeWidth={2} />
          </div>
          <div>
            <span className="badge badge-warning" style={{ marginBottom: '8px', padding: '6px 12px' }}>
              Device Needs Attention
            </span>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FCD34D', marginBottom: '6px', letterSpacing: '-0.02em' }}>
              {device.batteryLevelPercentage < 20 ? 'Battery Low' : 'Connection Interrupted'}
            </h2>
            <p style={{ fontSize: '15px', color: 'rgba(255, 255, 255, 0.8)' }}>
              {device.batteryLevelPercentage < 20
                ? `Device battery is down to ${device.batteryLevelPercentage}%. Please plug in the device to charge.`
                : 'Device connection lost. Attempting to reconnect automatically.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Safe / Normal state
  return (
    <div
      className="premium-card animate-fade-in-up"
      style={{
        padding: '2.5rem',
        background: 'linear-gradient(145deg, rgba(15, 155, 142, 0.08) 0%, rgba(30, 41, 59, 0.4) 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Decorative background glow */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        right: '-50px',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(45, 212, 191, 0.15) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: '68px', height: '68px',
              borderRadius: '20px',
              background: 'linear-gradient(135deg, var(--color-status-clear), var(--color-status-clear-dark))',
              color: '#FFF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(15, 155, 142, 0.4)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <ShieldCheck size={36} strokeWidth={1.5} />
            </div>
            <div style={{
              position: 'absolute', bottom: '-4px', right: '-4px',
              width: '20px', height: '20px', borderRadius: '50%',
              backgroundColor: 'var(--color-status-clear-light)',
              border: '3px solid var(--bg-surface)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
               <div className="status-dot clear dot-pulse" style={{ backgroundColor: '#FFF', width: '6px', height: '6px' }} />
            </div>
          </div>

          <div>
            <span className="badge badge-clear" style={{ marginBottom: '8px' }}>
              <UserCheck size={12} strokeWidth={3} style={{ marginRight: '2px' }} /> Protected &amp; Verified
            </span>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px', letterSpacing: '-0.02em' }}>
              Mama Ngozi Okafor is safe
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)' }}>
              Her device is connected and everything is working normally.
            </p>
          </div>
        </div>

        {/* Status Pills */}
        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
          {[
            { icon: <Radio size={14} />, label: 'Bluetooth' },
            { icon: <BatteryCharging size={14} />, label: '82% Battery' },
            { icon: <Wifi size={14} />, label: 'Connected' },
          ].map(({ icon, label }) => (
            <div key={label} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13px',
              fontWeight: 800,
              color: 'var(--text-primary)',
              background: 'rgba(255, 255, 255, 0.05)',
              padding: '10px 16px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(8px)',
              boxShadow: 'var(--shadow-xs)',
              letterSpacing: '0.02em'
            }}>
              <span style={{ color: 'var(--color-status-clear-light)' }}>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
