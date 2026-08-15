import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowRight, Bell } from '@phosphor-icons/react';
import { IncidentAlert } from '../../types';
import { formatDateUtc, formatTimeUtc } from '../common/formatDate';

interface Props {
  onViewAll: () => void;
  onSelectAlert: (alert: IncidentAlert) => void;
}

export const RecentAlertsCard: React.FC<Props> = ({ onViewAll, onSelectAlert }) => {
  const { alerts } = useAppState();
  const recentAlerts = alerts.slice(0, 3);

  return (
    <div
      className="cg-card"
      style={{
        gridColumn: 'span 2',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#212529', margin: 0 }}>Recent Alerts</h3>
        <button
          onClick={onViewAll}
          style={{
            fontSize: '13px',
            color: '#3B82F6',
            fontWeight: 600,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: 0,
          }}
        >
          <span>View all</span>
          <ArrowRight size={14} color="#3B82F6" />
        </button>
      </div>

      {recentAlerts.length === 0 ? (
        <div style={{ padding: '24px 0', textAlign: 'center', color: '#6B7280' }}>
          <Bell size={32} color="#9CA3AF" style={{ margin: '0 auto 8px auto', display: 'block' }} />
          <p style={{ fontSize: '13px', margin: 0 }}>No recent alerts logged.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {recentAlerts.map((alert, index) => {
            let dotColor = '#9CA3AF';
            if (alert.status !== 'resolved') {
              dotColor = alert.type === 'fall' ? '#DC2626' : '#F59E0B';
            }

            return (
              <React.Fragment key={alert.id}>
                {index > 0 && <div style={{ height: '1px', backgroundColor: '#F3F4F6' }} />}
                <div
                  onClick={() => onSelectAlert(alert)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 0',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: dotColor,
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <span style={{ fontSize: '14px', fontWeight: 600, color: '#212529', display: 'block' }}>
                        {alert.type === 'fall' ? 'Fall Detected' : 'SOS Pressed'}
                      </span>
                      <span style={{ fontSize: '12px', color: '#6B7280' }}>
                        {formatDateUtc(alert.triggeredAt)} · {formatTimeUtc(alert.triggeredAt)}
                      </span>
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      color: alert.status === 'resolved' ? '#059669' : '#DC2626',
                      backgroundColor: alert.status === 'resolved' ? '#ECFDF5' : '#FFF1F2',
                      padding: '3px 10px',
                      borderRadius: '9999px',
                      border: `1px solid ${alert.status === 'resolved' ? '#A7F3D0' : '#FECACA'}`,
                    }}
                  >
                    {alert.status === 'resolved' ? 'Resolved' : 'Active'}
                  </span>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
};

