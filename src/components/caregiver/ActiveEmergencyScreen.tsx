import React, { useState, useEffect } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { MapContainer } from '../common/MapContainer';
import {
  WarningCircle, ArrowDown, MapPin, CheckCircle,
  Clock, XCircle, ArrowRight
} from '@phosphor-icons/react';

interface Props {
  onReturnToDashboard?: () => void;
}

export const ActiveEmergencyScreen: React.FC<Props> = ({ onReturnToDashboard }) => {
  const { activeEmergency, acknowledgeEmergency, resolveEmergency, cancelFalseAlarm, contacts } = useAppState();

  const [showFalseAlarmModal, setShowFalseAlarmModal] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const [isResolved, setIsResolved] = useState(false);
  const [resolvedType, setResolvedType] = useState<'resolved' | 'cancelled'>('resolved');
  
  // Responder Tracking Mock State
  const [responderLoc, setResponderLoc] = useState<{latitude: number; longitude: number} | null>(null);
  const [eta, setEta] = useState(8);

  const isAcknowledged = activeEmergency?.status === 'acknowledged';

  useEffect(() => {
    if (isAcknowledged && activeEmergency?.location) {
      let currentLat = activeEmergency.location.latitude + 0.01;
      let currentLng = activeEmergency.location.longitude + 0.01;
      
      setResponderLoc({ latitude: currentLat, longitude: currentLng });

      const interval = setInterval(() => {
        currentLat -= 0.0005;
        currentLng -= 0.0005;

        const distLat = currentLat - activeEmergency.location.latitude;
        const distLng = currentLng - activeEmergency.location.longitude;
        
        if (Math.abs(distLat) < 0.001 && Math.abs(distLng) < 0.001) {
          setEta(0);
          clearInterval(interval);
        } else {
          setEta(prev => Math.max(1, prev - 1));
        }

        setResponderLoc({ latitude: currentLat, longitude: currentLng });
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isAcknowledged, activeEmergency?.location]);

  // Auto return countdown when resolved
  useEffect(() => {
    if (!isResolved) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onReturnToDashboard) onReturnToDashboard();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isResolved, onReturnToDashboard]);

  if (!activeEmergency && !isResolved) {
    return null;
  }

  // STATE 4 / STATE 5: RESOLVED OR CANCELLED FULL SCREEN TRANSITION
  if (isResolved) {
    const isCancelled = resolvedType === 'cancelled';
    return (
      <div
        style={{
          width: '100%',
          minHeight: '600px',
          backgroundColor: isCancelled ? '#F3F4F6' : '#ECFDF5',
          borderRadius: '16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
          textAlign: 'center',
          transition: 'all 400ms ease',
        }}
      >
        <div
          style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            backgroundColor: isCancelled ? '#E5E7EB' : '#D1FAE5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '24px',
          }}
        >
          {isCancelled ? (
            <XCircle size={64} color="#6B7280" weight="fill" />
          ) : (
            <CheckCircle size={64} color="#10B981" weight="fill" />
          )}
        </div>

        <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', marginBottom: '8px' }}>
          {isCancelled ? 'Alert Cancelled — False Alarm' : 'Incident Resolved'}
        </h2>

        <p style={{ fontSize: '14px', color: '#6B7280', maxWidth: '400px', marginBottom: '24px' }}>
          {isCancelled
            ? 'The alert was marked as a false alarm. All registered emergency contacts have been notified.'
            : 'Caregiver has confirmed situation is clear and protected individual is safe.'}
        </p>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E9ECEF',
            borderRadius: '12px',
            padding: '16px 24px',
            marginBottom: '32px',
            fontSize: '13px',
            color: '#374151',
          }}
        >
          <span>Returning to dashboard in </span>
          <strong style={{ color: '#3B82F6', fontSize: '15px' }}>{countdown}s</strong>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => onReturnToDashboard?.()}
            style={{
              backgroundColor: '#3B82F6',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9999px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Return to Dashboard Now
          </button>
        </div>
      </div>
    );
  }

  const handleAcknowledge = () => {
    if (activeEmergency) {
      acknowledgeEmergency(activeEmergency.id, 'Emmanuel Okafor (Primary Caregiver)');
    }
  };

  const handleConfirmResolve = () => {
    if (activeEmergency) {
      resolveEmergency(activeEmergency.id, 'Resolved by Emmanuel Okafor');
      setResolvedType('resolved');
      setIsResolved(true);
    }
  };

  const handleConfirmFalseAlarm = () => {
    if (activeEmergency) {
      cancelFalseAlarm(activeEmergency.id);
      setResolvedType('cancelled');
      setIsResolved(true);
      setShowFalseAlarmModal(false);
    }
  };

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="cg-emergency-container animate-fade-in-up"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        width: '100%',
      }}
    >
      {/* TWO COLUMN LAYOUT (DESKTOP) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: '24px',
        }}
      >
        {/* LEFT COLUMN (60% width) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* [1] EMERGENCY HERO CARD */}
          <div
            style={{
              backgroundColor: isAcknowledged ? '#ECFDF5' : '#FFF1F2',
              border: `2px solid ${isAcknowledged ? '#10B981' : '#DC2626'}`,
              borderRadius: '16px',
              padding: '32px',
              transition: 'all 300ms ease',
            }}
          >
            {/* TOP SECTION */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <WarningCircle
                  size={32}
                  color={isAcknowledged ? '#10B981' : '#DC2626'}
                  weight="fill"
                />
                <div>
                  <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#111827', margin: 0, lineHeight: 1.2 }}>
                    {isAcknowledged
                      ? 'Help is Coming'
                      : activeEmergency?.type === 'fall'
                      ? 'Fall Detected'
                      : 'SOS Activated'}
                  </h1>
                </div>
              </div>

              {/* Time Badge Pill */}
              <div
                style={{
                  backgroundColor: isAcknowledged ? '#10B981' : '#DC2626',
                  color: '#FFFFFF',
                  fontSize: '13px',
                  fontWeight: 600,
                  borderRadius: '9999px',
                  padding: '6px 14px',
                  whiteSpace: 'nowrap',
                }}
              >
                {new Date(activeEmergency?.triggeredAt || '').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
            </div>

            {/* DIVIDER */}
            <div style={{ height: '1px', backgroundColor: isAcknowledged ? '#A7F3D0' : '#FEE2E2', margin: '20px 0' }} />

            {/* BOTTOM SECTION (3 data points flex row) */}
            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
              {/* WHAT */}
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                  EVENT
                </span>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#111827', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>{activeEmergency?.type === 'fall' ? 'Fall Detected' : 'SOS Activated'}</span>
                  <ArrowDown size={16} color={isAcknowledged ? '#10B981' : '#DC2626'} />
                </div>
              </div>

              {/* WHEN */}
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                  DETECTED
                </span>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>
                  {new Date(activeEmergency?.triggeredAt || '').toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <span style={{ fontSize: '12px', color: '#6B7280' }}>Today</span>
              </div>

              {/* WHERE */}
              <div>
                <span style={{ fontSize: '11px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                  LOCATION
                </span>
                <div style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>
                  Victoria Island
                </div>
                <span style={{ fontSize: '12px', color: '#6B7280' }}>Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* [2] MAP CARD */}
          <div
            className="cg-card"
            style={{
              padding: 0,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                borderBottom: '1px solid #E9ECEF',
              }}
            >
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#212529' }}>Live Location</span>
              <span style={{ fontSize: '13px', color: '#3B82F6', fontWeight: 600 }}>Full map →</span>
            </div>

            {/* Map Container and Info Bar Wrapper */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '340px', overflow: 'hidden' }}>
                <MapContainer 
                  location={activeEmergency?.location || { latitude: 6.4281, longitude: 3.4219, address: '14 Saka Tinubu Street', timestamp: new Date().toISOString(), accuracyMeters: 4 }} 
                  height="340px" 
                  isEmergency={true} 
                  responderLocation={responderLoc ? { ...responderLoc, address: 'En route', timestamp: new Date().toISOString(), accuracyMeters: 5 } : null}
                />
              </div>

              {/* Responder / ETA Panel (if acknowledged) OR basic info bar */}
              {isAcknowledged ? (
                <div style={{
                  background: '#F0FDF4',
                  borderTop: '1px solid #A7F3D0',
                  padding: '16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#10B981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <CheckCircle size={24} weight="fill" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: 700, color: '#065F46' }}>
                        Responder En Route
                      </span>
                      <span style={{ fontSize: '13px', color: '#047857' }}>
                        Emmanuel Okafor is on their way
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '12px', color: '#047857', textTransform: 'uppercase', fontWeight: 700, display: 'block' }}>ETA</span>
                    <span style={{ fontSize: '20px', fontWeight: 800, color: '#065F46' }}>
                      {eta === 0 ? 'Arrived' : `${eta} mins`}
                    </span>
                  </div>
                </div>
              ) : (
                <div style={{
                  background: '#F9FAFB',
                  borderTop: '1px solid #E9ECEF',
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  {/* Left side */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <MapPin size={16} color="#3B82F6" weight="fill" />
                    <span style={{ fontSize: '13px', fontWeight: 500, color: '#111827' }}>
                      {activeEmergency?.location.address || '14 Saka Tinubu Street, Victoria Island, Lagos'}
                    </span>
                  </div>

                  {/* Right side */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '12px', color: '#6B7280' }}>
                      {new Date(activeEmergency?.location.timestamp || new Date()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        color: '#3B82F6',
                        backgroundColor: '#EFF6FF',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      GPS ±4m
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (40% width) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* [3] ESCALATION TIMELINE CARD */}
          <div
            className="cg-card"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#111827', margin: 0 }}>Escalation Timeline</h3>
              <span
                style={{
                  fontSize: '12px',
                  color: '#6B7280',
                  backgroundColor: '#F3F4F6',
                  borderRadius: '9999px',
                  padding: '2px 10px',
                }}
              >
                {contacts.length + 1} events
              </span>
            </div>

            {/* Timeline Items List */}
            <div
              aria-live="polite"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
                flex: 1,
              }}
            >
              {/* Timeline Items */}
              {contacts.map((contact, index) => {
                const isCurrentStep = contact.priority === activeEmergency?.currentEscalationStep;
                const isPassed = (activeEmergency?.currentEscalationStep || 1) > contact.priority;
                const attempt = activeEmergency?.contactAttempts.find((ca) => ca.contactId === contact.id);

                let badgeText = 'Pending';
                let badgeBg = '#F3F4F6';
                let badgeColor = '#6B7280';

                if (isPassed) {
                  badgeText = attempt?.status === 'acknowledged' ? 'Acknowledged' : 'No Answer';
                  badgeBg = attempt?.status === 'acknowledged' ? '#ECFDF5' : '#F3F4F6';
                  badgeColor = attempt?.status === 'acknowledged' ? '#059669' : '#6B7280';
                } else if (isCurrentStep) {
                  badgeText = 'Contacting...';
                  badgeBg = '#EFF6FF';
                  badgeColor = '#3B82F6';
                }

                return (
                  <div
                    key={contact.id}
                    className="animate-slide-in-left"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 12px',
                      borderRadius: isCurrentStep ? '0 8px 8px 0' : '8px',
                      backgroundColor: isCurrentStep ? '#F8FAFF' : 'transparent',
                      borderLeft: isCurrentStep ? '2px solid #3B82F6' : 'none',
                      position: 'relative',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: isCurrentStep ? '#3B82F6' : isPassed ? (attempt?.status === 'acknowledged' ? '#10B981' : '#9CA3AF') : '#E5E7EB',
                          boxShadow: isCurrentStep ? '0 0 8px #3B82F6' : 'none',
                        }}
                      />
                      <div>
                        <span style={{ fontSize: '11px', color: '#9CA3AF', fontFamily: 'monospace', display: 'block' }}>
                          14:32:{10 + index * 15}
                        </span>
                        <span style={{ fontSize: '13px', fontWeight: 500, color: '#374151' }}>
                          Contacting {contact.name}
                        </span>
                      </div>
                    </div>

                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 500,
                        backgroundColor: badgeBg,
                        color: badgeColor,
                        padding: '3px 10px',
                        borderRadius: '9999px',
                      }}
                    >
                      {badgeText}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* [4] ACTION BUTTONS CARD */}
          <div
            className="cg-card"
            style={{
              padding: '20px 24px',
            }}
          >
            {/* PRIMARY ACTION */}
            {!isAcknowledged ? (
              <button
                onClick={handleAcknowledge}
                style={{
                  width: '100%',
                  height: '48px',
                  backgroundColor: '#10B981',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '9999px',
                  fontSize: '15px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 2px 6px rgba(16, 185, 129, 0.3)',
                  transition: 'background-color 150ms ease',
                }}
              >
                <CheckCircle size={18} color="#FFFFFF" weight="fill" />
                <span>I'm Responding</span>
              </button>
            ) : (
              <button
                onClick={handleConfirmResolve}
                style={{
                  width: '100%',
                  height: '48px',
                  backgroundColor: '#3B82F6',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '9999px',
                  fontSize: '15px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 2px 6px rgba(59, 130, 246, 0.3)',
                }}
              >
                <CheckCircle size={18} color="#FFFFFF" weight="fill" />
                <span>Mark as Resolved</span>
              </button>
            )}

            {/* SECONDARY ACTION: False Alarm */}
            {!isAcknowledged && (
              <button
                onClick={() => setShowFalseAlarmModal(true)}
                style={{
                  width: '100%',
                  height: '44px',
                  backgroundColor: 'transparent',
                  border: '1px solid #E9ECEF',
                  borderRadius: '9999px',
                  color: '#6B7280',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  marginTop: '10px',
                  transition: 'all 150ms ease',
                }}
              >
                This is a False Alarm
              </button>
            )}

            <p style={{ fontSize: '12px', color: '#9CA3AF', textAlign: 'center', marginTop: '12px', margin: '12px 0 0 0' }}>
              {isAcknowledged
                ? 'Incident acknowledged. Confirm resolution when protected person is verified safe.'
                : 'Acknowledging will notify all contacts that help is coming.'}
            </p>
          </div>
        </div>
      </div>

      {/* FALSE ALARM CONFIRMATION MODAL */}
      {showFalseAlarmModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '24px',
              maxWidth: '400px',
              width: '90%',
              boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
            }}
          >
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', marginTop: 0 }}>
              Cancel this alert?
            </h3>
            <p style={{ fontSize: '14px', color: '#6B7280', marginBottom: '24px' }}>
              This will mark the alert as a false alarm and notify all emergency contacts that no dispatch is needed.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowFalseAlarmModal(false)}
                style={{
                  backgroundColor: '#F3F4F6',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 16px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Go Back
              </button>
              <button
                onClick={handleConfirmFalseAlarm}
                style={{
                  backgroundColor: '#DC2626',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 16px',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Yes, Cancel Alert
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
