import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { CaretRight, PencilSimple, Trash, User, Plus, X, CheckCircle, CaretUp, CaretDown } from '@phosphor-icons/react';
import { Avatar } from '../common/Avatar';

export const ContactReorderList: React.FC = () => {
  const { contacts, addContact } = useAppState();

  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !relationship) return;
    addContact({ name, phone, relationship });
    setName('');
    setPhone('');
    setRelationship('');
    setIsAdding(false);
  };

  const getAvatarColor = (priority: number, isArc: boolean) => {
    if (isArc) return '#10B981';
    switch (priority) {
      case 1: return '#3B82F6';
      case 2: return '#8B5CF6';
      case 3: return '#F59E0B';
      default: return '#3B82F6';
    }
  };

  return (
    <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column' }}>
      
      {/* Page Header */}
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#111827', margin: '0 0 4px 0' }}>Emergency Contacts</h2>
          <p style={{ fontSize: '13px', color: '#6B7280', margin: 0 }}>
            Manage the order of people we call when an emergency is detected.
          </p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          style={{
            backgroundColor: '#3B82F6',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '8px',
            padding: '8px 16px',
            fontSize: '13px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Plus size={16} weight="bold" />
          <span>Add Contact</span>
        </button>
      </div>

      {/* TOP CARD (Escalation Flow) */}
      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E9ECEF',
        borderRadius: '16px',
        padding: '20px 24px',
      }}>
        <div style={{
          fontSize: '11px',
          color: '#9CA3AF',
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: '12px',
          fontWeight: 700
        }}>
          Automatic Escalation Flow
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          {/* Alert Triggered */}
          <div style={{
            background: '#FEE2E2',
            color: '#DC2626',
            borderRadius: '9999px',
            padding: '6px 14px',
            fontSize: '13px',
            fontWeight: 600,
          }}>
            Alert Triggered
          </div>
          
          <CaretRight size={14} color="#9CA3AF" weight="bold" />

          {/* Contact Pills */}
          {contacts.map((c, idx) => (
            <React.Fragment key={c.id}>
              <div style={{
                background: c.isArcEscalation ? '#F0FDF4' : '#EFF6FF',
                color: c.isArcEscalation ? '#059669' : '#3B82F6',
                borderRadius: '9999px',
                padding: '6px 14px',
                fontSize: '13px',
                fontWeight: 600,
              }}>
                {c.isArcEscalation ? 'ARC Operator' : `0${c.priority} ${c.name.split(' ')[0]}`}
              </div>
              {idx < contacts.length - 1 && <CaretRight size={14} color="#9CA3AF" weight="bold" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Add Contact Form */}
      {isAdding && (
        <form
          onSubmit={handleAddSubmit}
          style={{ 
            marginTop: '24px',
            background: '#FFFFFF',
            border: '1px solid #3B82F6',
            borderRadius: '16px',
            padding: '24px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>
              Add New Emergency Contact
            </h3>
            <button type="button" onClick={() => setIsAdding(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
              <X size={20} color="#6B7280" />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>Full Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required style={{
                width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #E9ECEF', background: '#F9FAFB', fontSize: '14px', boxSizing: 'border-box'
              }} />
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>Relationship</label>
              <input type="text" value={relationship} onChange={e => setRelationship(e.target.value)} required style={{
                width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #E9ECEF', background: '#F9FAFB', fontSize: '14px', boxSizing: 'border-box'
              }} />
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '8px' }}>Phone Number</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required style={{
                width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #E9ECEF', background: '#F9FAFB', fontSize: '14px', boxSizing: 'border-box'
              }} />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button type="button" onClick={() => setIsAdding(false)} style={{
              background: '#F3F4F6', color: '#374151', border: 'none', borderRadius: '8px', padding: '10px 16px', fontSize: '14px', fontWeight: 600, cursor: 'pointer'
            }}>Cancel</button>
            <button type="submit" style={{
              background: '#3B82F6', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '10px 16px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px'
            }}>
              <CheckCircle size={16} weight="bold" /> Save Contact
            </button>
          </div>
        </form>
      )}

      {/* CONTACT LIST CARD */}
      <div style={{
        background: '#FFFFFF',
        border: '1px solid #E9ECEF',
        borderRadius: '16px',
        padding: '8px 0',
        marginTop: '24px',
      }}>
        {contacts.map((contact, index) => {
          const isArc = contact.isArcEscalation;
          const isLast = index === contacts.length - 1;

          return (
            <div key={contact.id} style={{
              padding: '16px 24px',
              borderBottom: isLast ? 'none' : '1px solid #F3F4F6',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              background: isArc ? '#F0FDF4' : 'transparent',
            }}>
              
              {/* Priority badge */}
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: '#EFF6FF',
                color: '#3B82F6',
                fontSize: '11px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                {contact.priority}
              </div>

              {/* Avatar circle */}
              <Avatar name={isArc ? "ARC Operator" : contact.name} size="lg" />

              {/* Contact info */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>
                  {contact.name}
                </span>
                <span style={{ fontSize: '12px', color: '#6B7280' }}>
                  {contact.relationship} · {contact.phone}
                </span>
              </div>

              {/* Actions */}
              {isArc ? (
                <div style={{
                  background: '#ECFDF5',
                  color: '#059669',
                  borderRadius: '9999px',
                  padding: '3px 10px',
                  fontSize: '11px',
                  fontWeight: 600,
                }}>
                  Always On Call
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={{
                    background: 'none', border: 'none', cursor: 'pointer', padding: '6px', color: '#6B7280', transition: 'color 150ms ease'
                  }} onMouseEnter={e => e.currentTarget.style.color = '#3B82F6'} onMouseLeave={e => e.currentTarget.style.color = '#6B7280'}>
                    <PencilSimple size={18} />
                  </button>
                  <button style={{
                    background: 'none', border: 'none', cursor: 'pointer', padding: '6px', color: '#6B7280', transition: 'color 150ms ease'
                  }} onMouseEnter={e => e.currentTarget.style.color = '#DC2626'} onMouseLeave={e => e.currentTarget.style.color = '#6B7280'}>
                    <Trash size={18} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
