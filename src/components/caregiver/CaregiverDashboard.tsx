import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { PremiumStatusCard } from './PremiumStatusCard';
import { BatteryCard } from './BatteryCard';
import { SignalCard } from './SignalCard';
import { RecentAlertsCard } from './RecentAlertsCard';
import { LocationCard } from './LocationCard';
import { WhoWeCallNextCard } from './WhoWeCallNextCard';
import { EmergencyBanner } from './EmergencyBanner';
import { IncidentDetailModal } from './IncidentDetailModal';
import { IncidentAlert } from '../../types';

interface Props {
  onNavigateTab: (tab: string) => void;
  notificationPermission?: string;
  onRequestPermission?: () => void;
}

export const CaregiverDashboard: React.FC<Props> = ({ onNavigateTab, notificationPermission, onRequestPermission }) => {
  const { activeEmergency } = useAppState();
  const [selectedModalAlert, setSelectedModalAlert] = useState<IncidentAlert | null>(null);

  return (
    <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Top Banner if Notifications Blocked/Default */}
      {notificationPermission && notificationPermission !== 'granted' && notificationPermission !== 'unsupported' && (
        <div style={{
          backgroundColor: '#FFFBEB',
          border: '1px solid #FDE68A',
          padding: '12px 16px',
          borderRadius: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '14px', color: '#92400E', fontWeight: 500 }}>
            Enable notifications to receive emergency alerts immediately.
          </span>
          <button 
            onClick={onRequestPermission}
            style={{
              backgroundColor: '#D97706',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            Enable Now
          </button>
        </div>
      )}

      {/* Top Banner if Active Emergency exists */}
      {activeEmergency && (
        <EmergencyBanner
          onClick={() => onNavigateTab('emergency')}
          alertType={activeEmergency.type === 'fall' ? 'Fall Detected' : 'SOS Pressed'}
        />
      )}

      {/* DESKTOP 6-COLUMN GRID FOR EXACT SPEC MATCHING */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '24px',
          width: '100%',
        }}
      >
        {/* ROW 1 */}
        {/* [1] PREMIUM STATUS CARD (col-span 4) */}
        <PremiumStatusCard />

        {/* [2] BATTERY CARD (col-span 1) */}
        <BatteryCard />

        {/* [3] SIGNAL CARD (col-span 1) */}
        <SignalCard />

        {/* ROW 2 */}
        {/* [4] RECENT ALERTS CARD (col-span 3) */}
        <RecentAlertsCard
          onViewAll={() => onNavigateTab('alerts')}
          onSelectAlert={(alert) => setSelectedModalAlert(alert)}
        />

        {/* [5] LOCATION CARD (col-span 3) */}
        <LocationCard onViewMap={() => onNavigateTab('location')} />

        {/* ROW 3 */}
        {/* [6] WHO WE CALL NEXT CARD (col-span 6) */}
        <WhoWeCallNextCard onManage={() => onNavigateTab('contacts')} />
      </div>

      {/* Incident Detail Modal */}
      {selectedModalAlert && (
        <IncidentDetailModal
          alert={selectedModalAlert}
          onClose={() => setSelectedModalAlert(null)}
        />
      )}
    </div>
  );
};
