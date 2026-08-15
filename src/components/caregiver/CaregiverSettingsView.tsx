import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { User, Bell, Shield, CheckCircle, ChatCircle, ArrowRight, WarningCircle } from '@phosphor-icons/react';
import { CustomSelect } from '../common/CustomSelect';

interface Props {
  onNavigateTab?: (tab: string) => void;
}

// Custom toggle switch component
const Toggle: React.FC<{ enabled: boolean; onToggle: () => void; label?: string }> = ({ enabled, onToggle, label }) => (
  <label style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }} aria-label={label}>
    <input
      type="checkbox"
      checked={enabled}
      onChange={onToggle}
      style={{ opacity: 0, width: 0, height: 0, position: 'absolute' }}
    />
    <span style={{
      width: '44px', height: '24px', borderRadius: '9999px',
      background: enabled ? '#3B82F6' : '#E9ECEF', position: 'relative',
      transition: 'background 200ms ease', display: 'inline-block', flexShrink: 0,
    }}>
      <span style={{
        width: '20px', height: '20px', borderRadius: '50%',
        background: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        position: 'absolute', top: '2px', left: '2px', transition: 'transform 200ms ease',
        transform: enabled ? 'translateX(20px)' : 'translateX(0)',
      }} />
    </span>
  </label>
);

export const CaregiverSettingsView: React.FC<Props> = ({ onNavigateTab }) => {
  const { device } = useAppState();

  const [name, setName] = useState('Emmanuel Okafor');
  const [email, setEmail] = useState('emmanuel.okafor@example.ng');
  const [phone, setPhone] = useState('+234 803 123 4567');
  const [relationship, setRelationship] = useState('Primary Caregiver (Son)');

  const [pushEnabled, setPushEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);

  const [fallSensitivity, setFallSensitivity] = useState('high');
  const [locationSharing, setLocationSharing] = useState('always');

  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isShaking, setIsShaking] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Please enter a valid email address';
    if (!phone.trim()) newErrors.phone = 'Please enter a valid phone number';
    if (!relationship.trim()) newErrors.relationship = 'Relationship is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 400);
      return;
    }
    setSaveSuccessMessage('Settings saved successfully.');
    setTimeout(() => setSaveSuccessMessage(null), 3500);
  };

  const clearError = (field: string) => {
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const sectionStyle = {
    backgroundColor: '#FFFFFF', border: '1px solid #E9ECEF',
    borderRadius: '16px', padding: '24px', marginBottom: '24px',
  };

  const getInputStyle = (field: string) => ({
    backgroundColor: errors[field] ? '#FFF5F5' : '#F9FAFB',
    border: errors[field] ? '1px solid #DC2626' : '1px solid #E9ECEF',
    borderRadius: '8px', padding: '10px 14px', color: '#111827',
    fontSize: '14px', width: '100%', boxSizing: 'border-box' as const,
    outline: 'none',
    boxShadow: errors[field] ? '0 0 0 3px rgba(220,38,38,0.1)' : 'none',
    transition: 'all 200ms ease'
  });

  const labelStyle = {
    fontSize: '14px', color: '#374151', fontWeight: 500,
    display: 'block', marginBottom: '8px',
  };

  const headerStyle = {
    fontSize: '14px', fontWeight: 600, color: '#111827',
    display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px',
  };

  const ErrorMessage = ({ msg }: { msg?: string }) => {
    if (!msg) return null;
    return (
      <div className="error-message" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', animation: 'errorEnter 150ms ease-out forwards' }}>
        <WarningCircle size={14} color="#DC2626" weight="fill" />
        <span style={{ fontSize: '12px', color: '#DC2626', fontWeight: 500 }}>{msg}</span>
      </div>
    );
  };

  return (
    <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#111827', margin: '0 0 4px 0' }}>Caregiver Settings & Account</h2>
        <p style={{ fontSize: '13px', color: '#6B7280', margin: 0 }}>
          Manage your notification channels, profile, and alert preferences.
        </p>
      </div>

      {saveSuccessMessage && (
        <div style={{
          marginBottom: '24px', padding: '12px 16px', borderRadius: '12px',
          background: '#F0FDF4', border: '1px solid #D1FAE5', color: '#059669',
          fontSize: '14px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px',
        }}>
          <CheckCircle size={18} weight="fill" />
          <span>{saveSuccessMessage}</span>
        </div>
      )}

      <form onSubmit={handleSave} noValidate style={{ display: 'flex', flexDirection: 'column' }}>
        
        {/* Account & Profile */}
        <div style={sectionStyle}>
          <div style={headerStyle}>
            <User size={18} color="#3B82F6" weight="fill" />
            Account & Caregiver Profile
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={labelStyle}>Caregiver Full Name</label>
              <input 
                type="text" style={getInputStyle('name')} 
                value={name} 
                onChange={e => { setName(e.target.value); clearError('name'); }} 
              />
              <ErrorMessage msg={errors.name} />
            </div>
            <div>
              <label style={labelStyle}>Relationship to Wearer</label>
              <input 
                type="text" style={getInputStyle('relationship')} 
                value={relationship} 
                onChange={e => { setRelationship(e.target.value); clearError('relationship'); }} 
              />
              <ErrorMessage msg={errors.relationship} />
            </div>
            <div>
              <label style={labelStyle}>Notification Email</label>
              <input 
                type="email" style={getInputStyle('email')} 
                value={email} 
                onChange={e => { setEmail(e.target.value); clearError('email'); }} 
              />
              <ErrorMessage msg={errors.email} />
            </div>
            <div>
              <label style={labelStyle}>Mobile Phone (WhatsApp/Calls)</label>
              <input 
                type="tel" style={getInputStyle('phone')} 
                value={phone} 
                onChange={e => { setPhone(e.target.value); clearError('phone'); }} 
              />
              <ErrorMessage msg={errors.phone} />
            </div>
          </div>
        </div>

        {/* Alert Notification Channels */}
        <div style={sectionStyle}>
          <div style={headerStyle}>
            <Bell size={18} color="#3B82F6" weight="fill" />
            Alert Notifications & Delivery Channels
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {[
              { title: 'Mobile App Push Notifications', desc: 'Instant loud chime and push alert banner when fall or SOS occurs', state: pushEnabled, toggle: () => setPushEnabled(!pushEnabled) },
              { title: 'SMS Instant Text Alerts', desc: `Send SMS with live location link to ${phone}`, state: smsEnabled, toggle: () => setSmsEnabled(!smsEnabled) },
              { title: 'Email Incident Summaries', desc: 'Receive official incident reports and daily status logs via email', state: emailEnabled, toggle: () => setEmailEnabled(!emailEnabled) },
            ].map((item, index, arr) => (
              <div key={index} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '16px 0', borderBottom: index === arr.length - 1 ? 'none' : '1px solid #F3F4F6',
              }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#374151', fontWeight: 500 }}>{item.title}</div>
                  <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>{item.desc}</div>
                </div>
                <Toggle enabled={item.state} onToggle={item.toggle} label={item.title} />
              </div>
            ))}
          </div>
        </div>

        {/* Device Alert Rules */}
        <div style={sectionStyle}>
          <div style={headerStyle}>
            <Shield size={18} color="#3B82F6" weight="fill" />
            Device Alert Rules & Tracking
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={labelStyle}>Fall Detection Sensitivity</label>
              <CustomSelect 
                value={fallSensitivity}
                onChange={setFallSensitivity}
                options={[
                  { value: 'high', label: 'High (Recommended for elderly)' },
                  { value: 'medium', label: 'Medium (Balanced)' },
                  { value: 'low', label: 'Low (Fewer false alarms)' },
                  { value: 'off', label: 'Off (Disabled entirely)' }
                ]}
              />
            </div>

            <div>
              <label style={labelStyle}>Live Location Sharing</label>
              <CustomSelect 
                value={locationSharing}
                onChange={setLocationSharing}
                options={[
                  { value: 'always', label: 'Always On (24/7 Tracking)' },
                  { value: 'emergency', label: 'Emergency Only (On SOS/Fall)' },
                  { value: 'off', label: 'Disabled' }
                ]}
              />
            </div>
          </div>
        </div>

        {/* Support & Contact */}
        <div style={sectionStyle}>
          <div style={headerStyle}>
            <ChatCircle size={18} color="#3B82F6" weight="fill" />
            Support & Contact
          </div>
          
          <div 
            onClick={() => onNavigateTab?.('support')}
            style={{
              padding: '16px', borderRadius: '12px', border: '1px solid #E9ECEF', backgroundColor: '#F9FAFB',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer',
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>Need help?</div>
              <div style={{ fontSize: '13px', color: '#6B7280' }}>Chat with our team or find contact details.</div>
            </div>
            <ArrowRight size={18} color="#9CA3AF" />
          </div>
        </div>

        {/* Save Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
          <button
            type="submit"
            className={isShaking ? 'btn-shake' : ''}
            style={{
              padding: '12px 24px', backgroundColor: '#3B82F6', color: '#FFFFFF',
              border: 'none', borderRadius: '9999px', fontSize: '14px', fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
            }}
          >
            Save Settings
          </button>
        </div>

      </form>

      <style>
        {`
          @keyframes errorEnter {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .btn-shake {
            animation: shake 400ms ease;
          }
          @keyframes shake {
            0% { transform: translateX(0); }
            20% { transform: translateX(-6px); }
            40% { transform: translateX(6px); }
            60% { transform: translateX(-4px); }
            80% { transform: translateX(4px); }
            100% { transform: translateX(0); }
          }
        `}
      </style>
    </div>
  );
};
