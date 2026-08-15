import React from 'react';
import { IncidentAlert } from '../../types';
import { MapContainer } from '../common/MapContainer';
import {
  X, CheckCircle2, AlertCircle, Clock, MapPin, PhoneCall,
  Shield, UserCheck, Activity, ChevronRight
} from 'lucide-react';

interface Props {
  alert: IncidentAlert;
  onClose: () => void;
}

export const IncidentDetailModal: React.FC<Props> = ({ alert, onClose }) => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(6px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
    >
      <div
        className="card-surface animate-fade-in-up"
        style={{
          width: '100%',
          maxWidth: '640px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          border: '1px solid var(--border-strong)',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: alert.status === 'resolved' ? 'var(--bg-subtle)' : 'var(--color-status-danger-bg)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                padding: '8px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: alert.status === 'resolved' ? 'var(--color-status-clear)' : 'var(--color-status-danger)',
                color: '#FFF',
              }}
            >
              <AlertCircle size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                  {alert.type === 'fall' ? 'Fall Detected Alert' : 'SOS Button Trigger'}
                </span>
                <span className="text-mono" style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>
                  {alert.id}
                </span>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Protecting: <strong>{alert.wearerName}</strong> • {new Date(alert.triggeredAt).toLocaleString()}
              </p>
            </div>
          </div>

          <button className="btn btn-ghost btn-sm" onClick={onClose} style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Modal Content Body */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Incident Overview Card */}
          <div style={{ backgroundColor: 'var(--bg-subtle)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <span className="label-overline" style={{ display: 'block', marginBottom: '4px' }}>What Happened</span>
            <p style={{ fontSize: '13px', color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.5 }}>
              {alert.type === 'fall'
                ? `SafePulse device sensor detected an abrupt drop & impact for ${alert.wearerName}. Automated contact escalation chain was triggered immediately.`
                : `Manual SOS emergency button pressed on ${alert.wearerName}'s SafePulse pendant.`}
            </p>
          </div>

          {/* Location View */}
          <div>
            <span className="label-overline" style={{ display: 'block', marginBottom: '6px' }}>Incident Location</span>
            <MapContainer location={alert.location} height="180px" interactive={false} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', fontSize: '13px', fontWeight: 600 }}>
              <MapPin size={14} color="var(--color-status-clear)" />
              <span>{alert.location.address}</span>
            </div>
          </div>

          {/* Contact Escalation Results Breakdown */}
          <div>
            <span className="label-overline" style={{ display: 'block', marginBottom: '8px' }}>Emergency Call Escalation Results</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {alert.contactAttempts.map((ca, idx) => (
                <div
                  key={ca.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '13px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="text-mono" style={{ fontWeight: 800, color: 'var(--text-tertiary)' }}>0{idx + 1}</span>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{ca.contactName}</span>
                    <span className="text-mono" style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{ca.phone}</span>
                  </div>

                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: '12px',
                      color: ca.status === 'acknowledged' ? 'var(--color-status-clear-dark)' : 'var(--color-status-danger)',
                    }}
                  >
                    {ca.status === 'acknowledged' ? '✓ Answered & Acknowledged' : 'No Answer'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Incident Timeline */}
          <div>
            <span className="label-overline" style={{ display: 'block', marginBottom: '8px' }}>Step-by-Step Incident Timeline</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderLeft: '2px solid var(--border-color)', paddingLeft: '12px' }}>
              <div style={{ fontSize: '12px' }}>
                <span className="text-mono" style={{ fontWeight: 700, color: 'var(--text-tertiary)' }}>
                  {new Date(alert.triggeredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span style={{ marginLeft: '8px', color: 'var(--text-primary)', fontWeight: 600 }}>
                  Alert triggered on device {alert.deviceId}
                </span>
              </div>

              {alert.contactAttempts.map(ca => (
                <div key={ca.id} style={{ fontSize: '12px' }}>
                  <span className="text-mono" style={{ fontWeight: 700, color: 'var(--text-tertiary)' }}>
                    {new Date(ca.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span style={{ marginLeft: '8px', color: 'var(--text-secondary)' }}>
                    Called {ca.contactName} ({ca.status.replace('_', ' ')})
                  </span>
                </div>
              ))}

              {alert.resolvedAt && (
                <div style={{ fontSize: '12px' }}>
                  <span className="text-mono" style={{ fontWeight: 700, color: 'var(--color-status-clear)' }}>
                    {new Date(alert.resolvedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span style={{ marginLeft: '8px', color: 'var(--color-status-clear-dark)', fontWeight: 700 }}>
                    Incident resolved by {alert.acknowledgedBy || 'Caregiver'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn btn-secondary btn-md" onClick={onClose}>
            Close Incident Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
