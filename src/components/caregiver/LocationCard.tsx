import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { MapContainer } from '../common/MapContainer';
import { ArrowRight, MapPin } from '@phosphor-icons/react';
import { formatTimeUtc } from '../common/formatDate';

interface Props {
  onViewMap: () => void;
}

export const LocationCard: React.FC<Props> = ({ onViewMap }) => {
  const { device } = useAppState();

  return (
    <div
      className="cg-card"
      style={{
        gridColumn: 'span 2',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>Live Location</h3>
        <button
          onClick={onViewMap}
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
          <span>Full map</span>
          <ArrowRight size={14} color="#3B82F6" weight="bold" />
        </button>
      </div>

      {/* Container for map and info bar to attach them seamlessly */}
      <div style={{ border: '1px solid #E9ECEF', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Mini Map */}
        <div style={{ height: '160px', overflow: 'hidden' }}>
          <MapContainer location={device.location} height="164px" interactive={false} />
        </div>

        {/* Below map info bar */}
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
              {device.location.address}
            </span>
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '12px', color: '#6B7280' }}>
              {formatTimeUtc(device.location.timestamp)}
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
              GPS ±{device.location.accuracyMeters}m
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
