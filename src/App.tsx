import React, { useState, useEffect } from 'react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { CaregiverPortal } from './components/caregiver/CaregiverPortal';
import { ArcConsole } from './components/operator/ArcConsole';
import { AdminPortal } from './components/admin/AdminPortal';
import { Play, RotateCcw, AlertTriangle, ShieldAlert, Radio, X, Shield, Lock } from 'lucide-react';

const RootAppContent: React.FC = () => {
  // Read path from window.location.pathname (e.g. /caregiver, /operator, /admin)
  const [path, setPath] = useState<string>(window.location.pathname);
  const { activeEmergency, triggerEmergency, resetDemoData, setDevice } = useAppState();
  const [showSimulator, setShowSimulator] = useState(false);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (newPath: string) => {
    window.history.pushState({}, '', newPath);
    setPath(newPath);
  };

  // Route router logic
  let activeView: React.ReactNode = null;
  if (path === '/operator') {
    activeView = <ArcConsole />;
  } else if (path === '/admin') {
    activeView = <AdminPortal />;
  } else if (path === '/caregiver') {
    activeView = <CaregiverPortal />;
  } else {
    // Default Portal Gateway Selection Screen (Landing boundary)
    activeView = (
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#0F172A',
          color: '#F8FAFC',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
        }}
      >
        <div
          className="animate-fade-in-up"
          style={{
            maxWidth: '540px',
            width: '100%',
            backgroundColor: '#1E293B',
            border: '1px solid #334155',
            borderRadius: 'var(--radius-lg)',
            padding: '2rem',
            boxShadow: 'var(--shadow-xl)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--color-status-clear)',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem auto',
            }}
          >
            <Shield size={28} />
          </div>

          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            SafePulse Connected Safety Platform
          </h1>
          <p style={{ fontSize: '14px', color: '#94A3B8', marginBottom: '2rem', lineHeight: 1.5 }}>
            Select an isolated application environment to launch. Each application runs as a separate product environment.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button
              onClick={() => navigateTo('/caregiver')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.125rem 1.25rem',
                backgroundColor: 'rgba(15, 155, 142, 0.15)',
                border: '1.5px solid var(--color-status-clear)',
                borderRadius: 'var(--radius-md)',
                color: '#FFF',
                cursor: 'pointer',
              }}
            >
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '1rem', fontWeight: 700, display: 'block', color: '#2DD4BF' }}>
                  SafePulse Caregiver Portal
                </span>
                <span style={{ fontSize: '12px', color: '#CBD5E1' }}>
                  Customer-facing portal for Emmanuel protecting Mama Ngozi Okafor
                </span>
              </div>
              <span style={{ fontWeight: 700, fontSize: '13px', color: '#2DD4BF' }}>Launch /caregiver →</span>
            </button>

            <button
              onClick={() => navigateTo('/operator')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.125rem 1.25rem',
                backgroundColor: 'rgba(220, 38, 38, 0.12)',
                border: '1.5px solid rgba(220, 38, 38, 0.4)',
                borderRadius: 'var(--radius-md)',
                color: '#FFF',
                cursor: 'pointer',
              }}
            >
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '1rem', fontWeight: 700, display: 'block', color: '#F87171' }}>
                  SafePulse ARC Operator Console
                </span>
                <span style={{ fontSize: '12px', color: '#CBD5E1' }}>
                  24/7 Alarm Receiving Centre response and dispatch station
                </span>
              </div>
              <span style={{ fontWeight: 700, fontSize: '13px', color: '#F87171' }}>Launch /operator →</span>
            </button>

            <button
              onClick={() => navigateTo('/admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.125rem 1.25rem',
                backgroundColor: 'rgba(51, 65, 85, 0.5)',
                border: '1.5px solid #475569',
                borderRadius: 'var(--radius-md)',
                color: '#FFF',
                cursor: 'pointer',
              }}
            >
              <div style={{ textAlign: 'left' }}>
                <span style={{ fontSize: '1rem', fontWeight: 700, display: 'block', color: '#F8FAFC' }}>
                  SafePulse Admin Fleet Portal
                </span>
                <span style={{ fontSize: '12px', color: '#CBD5E1' }}>
                  Commercial fleet, customer accounts, hardware inventory & billing
                </span>
              </div>
              <span style={{ fontWeight: 700, fontSize: '13px', color: '#94A3B8' }}>Launch /admin →</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Floating Developer Event Simulator (Hidden from normal UI layout, toggleable via discrete bottom-right button) */}
      <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 999 }}>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => setShowSimulator(!showSimulator)}
          style={{
            backgroundColor: '#0F172A',
            color: '#F8FAFC',
            border: '1px solid #334155',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
          }}
        >
          <Play size={12} />
          <span>Simulate Emergency</span>
        </button>
      </div>

      {showSimulator && (
        <>
          <div onClick={() => setShowSimulator(false)} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000 }} />
          <div
            className="animate-fade-in-up"
            style={{
              position: 'fixed',
              bottom: '65px',
              right: '20px',
              width: '320px',
              backgroundColor: '#1E293B',
              color: '#FFFFFF',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-xl)',
              padding: '1.25rem',
              zIndex: 1001,
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Radio size={15} color="#38BDF8" /> Emergency Simulator
              </span>
              <button onClick={() => setShowSimulator(false)} style={{ color: '#94A3B8' }}><X size={15} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => { triggerEmergency('fall'); setShowSimulator(false); }}
                disabled={!!activeEmergency}
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>Trigger Fall Event</span>
                <span>RUN</span>
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => { triggerEmergency('sos'); setShowSimulator(false); }}
                disabled={!!activeEmergency}
                style={{ width: '100%', justifyContent: 'space-between' }}
              >
                <span>Press SOS Button</span>
                <span>RUN</span>
              </button>

              <button
                className="btn btn-secondary btn-sm"
                onClick={() => setDevice(prev => ({ ...prev, batteryLevelPercentage: 12 }))}
                style={{ width: '100%', justifyContent: 'space-between', color: '#F59E0B' }}
              >
                <span>Low Battery (12%)</span>
                <span>SET</span>
              </button>

              <button
                className="btn btn-ghost btn-sm"
                onClick={() => { resetDemoData(); setShowSimulator(false); }}
                style={{ color: '#94A3B8', marginTop: '4px', justifyContent: 'center' }}
              >
                <RotateCcw size={12} /> Reset Data
              </button>
            </div>
          </div>
        </>
      )}

      {/* Render Route Active View */}
      {activeView}
    </div>
  );
};

export const App: React.FC = () => (
  <AppStateProvider>
    <RootAppContent />
  </AppStateProvider>
);

export default App;
