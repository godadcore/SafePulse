import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowRight, Phone } from '@phosphor-icons/react';
import { Avatar } from '../common/Avatar';

interface Props {
  onManage: () => void;
}

export const WhoWeCallNextCard: React.FC<Props> = ({ onManage }) => {
  const { contacts } = useAppState();

  return (
    <div
      className="cg-card"
      style={{
        gridColumn: '1 / -1',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#212529', margin: 0 }}>Who we call next</h3>
        <button
          onClick={onManage}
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
          <span>Manage</span>
          <ArrowRight size={14} color="#3B82F6" />
        </button>
      </div>

      {/* Horizontal List of Contacts */}
      <div
        style={{
          display: 'flex',
          gap: '16px',
          overflowX: 'auto',
          paddingBottom: '4px',
        }}
      >
        {contacts.map((contact) => (
          <div
            key={contact.id}
            style={{
              flex: '1 0 240px',
              minWidth: '220px',
              backgroundColor: '#F8F9FA',
              border: '1px solid #E9ECEF',
              borderRadius: '12px',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 200ms ease',
            }}
          >
            {/* Avatar with Priority Badge */}
            <div style={{ position: 'relative' }}>
              <Avatar name={contact.name} size="md" />
              <div
                style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  backgroundColor: '#3B82F6',
                  color: '#FFFFFF',
                  fontSize: '9px',
                  fontWeight: 700,
                  border: '2px solid white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {contact.priority}
              </div>
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#212529',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {contact.name}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: '#6B7280',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {contact.relationship}
              </div>
              <div
                style={{
                  fontSize: '11px',
                  color: '#9CA3AF',
                  fontFamily: 'monospace',
                  marginTop: '2px',
                }}
              >
                {contact.phone}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
