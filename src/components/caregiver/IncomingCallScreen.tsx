import React, { useEffect, useRef, useState } from 'react';
import { CaretUp, Phone } from '@phosphor-icons/react';
import { Avatar } from '../common/Avatar';
import { EmergencyContact } from '../../types';

interface Props {
  contacts: EmergencyContact[];
  onAnswered: () => void;
  onFalseAlarm: () => void;
  onRespondInstead: () => void;
}

export const IncomingCallScreen: React.FC<Props> = ({ contacts, onAnswered, onFalseAlarm, onRespondInstead }) => {
  const [currentContactIdx, setCurrentContactIdx] = useState(0);
  const [statusText, setStatusText] = useState('Calling...');
  const [isAnswered, setIsAnswered] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const contact = contacts[currentContactIdx] || { name: 'Emergency Services', relationship: 'Default' };

  useEffect(() => {
    if (isAnswered) return;

    const audio = new Audio('/ringtone.mp3');
    audio.loop = true;
    audioRef.current = audio;

    const startAudio = () => {
      audio.play().catch(err => {
        console.warn('Ringtone blocked by browser autoplay policy:', err);
        setSoundBlocked(true);
      });
    };

    startAudio();

    let vibrateInterval: ReturnType<typeof setInterval> | undefined;
    const vibratePattern = [500, 300, 500, 300, 500] as const;
    const vibrate = () => {
      if ('vibrate' in navigator) {
        navigator.vibrate(vibratePattern);
      }
    };

    vibrate();
    vibrateInterval = setInterval(vibrate, 4000);

    const timeout = setTimeout(() => {
      setStatusText('No answer');
      setTimeout(() => {
        if (currentContactIdx < contacts.length - 1) {
          setCurrentContactIdx(prev => prev + 1);
          setStatusText('Calling...');
        } else {
          setIsAnswered(true);
          setStatusText(`✓ ${contact.name} answered`);
          setTimeout(onAnswered, 2000);
        }
      }, 2000);
    }, 30000);

    return () => {
      audio.pause();
      audio.currentTime = 0;
      clearTimeout(timeout);
      if (vibrateInterval) clearInterval(vibrateInterval);
    };
  }, [currentContactIdx, isAnswered, contacts, contact.name, onAnswered]);

  const handleManualAnswerSimulation = () => {
    setIsAnswered(true);
    setStatusText(`✓ ${contact.name} answered`);
    setTimeout(onAnswered, 2000);
  };

  const retrySound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setSoundBlocked(false);
    audio.play().catch(err => {
      console.warn('Ringtone retry blocked by browser autoplay policy:', err);
      setSoundBlocked(true);
    });
  };

  return (
    <div
      style={{
        position: 'fixed',
        right: '24px',
        bottom: '24px',
        width: '320px',
        background: '#0A0A0F',
        borderRadius: '24px',
        padding: '20px',
        boxShadow: '0 12px 40px rgba(0,0,0,0.35)',
        zIndex: 900,
        color: '#FFFFFF',
        pointerEvents: 'auto',
        transition: 'transform 240ms ease, opacity 240ms ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '10px',
            background: '#111827',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <Phone size={16} color="#FFFFFF" weight="fill" />
          </div>
          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>Calling {contact.name}</span>
        </div>
        <CaretUp size={14} color="rgba(255,255,255,0.45)" />
      </div>

      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
        <Avatar name={contact.name} size="md" style={{ width: '48px', height: '48px' }} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {contact.name}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>
            {contact.relationship}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
        <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.55)' }}>{statusText}</span>
        {!isAnswered && <span className="call-dots" aria-hidden="true" />}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <Avatar name={contact.name} size="sm" style={{ width: '32px', height: '32px', flexShrink: 0 }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#FFFFFF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {contact.name}
            </div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>
              {isAnswered ? 'Connected' : 'Incoming call'}
            </div>
          </div>
        </div>

        <button
          onClick={handleManualAnswerSimulation}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: 'none',
            background: '#10B981',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 16px rgba(16,185,129,0.4)',
            cursor: 'pointer',
            flexShrink: 0,
          }}
          aria-label="Answer call"
        >
          <Phone size={18} weight="fill" />
        </button>
      </div>

      {soundBlocked && !isAnswered && (
        <button
          onClick={retrySound}
          style={{
            marginTop: '12px',
            width: '100%',
            border: 'none',
            background: 'transparent',
            color: 'rgba(255,255,255,0.7)',
            fontSize: '12px',
            cursor: 'pointer',
            textAlign: 'center',
            padding: 0,
          }}
        >
          🔇 Tap to enable sound
        </button>
      )}

      <button
        onClick={onFalseAlarm}
        style={{
          marginTop: '12px',
          width: '100%',
          border: 'none',
          background: 'transparent',
          color: 'rgba(255,255,255,0.4)',
          fontSize: '12px',
          cursor: 'pointer',
          textAlign: 'center',
        }}
      >
        Mark as False Alarm
      </button>

      <style>
        {`
          .call-dots::after {
            content: '...';
            display: inline-block;
            width: 16px;
            overflow: hidden;
            vertical-align: bottom;
            animation: callDots 1.2s steps(4, end) infinite;
          }

          @keyframes callDots {
            0% { width: 0; }
            100% { width: 16px; }
          }
        `}
      </style>
    </div>
  );
};
