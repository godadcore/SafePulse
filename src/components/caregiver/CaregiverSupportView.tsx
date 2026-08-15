import React, { useState, useEffect, useRef } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useOverlay } from '../../context/OverlayContext';
import { ChatCircle, Envelope, Phone, ArrowRight, X, PaperPlaneRight } from '@phosphor-icons/react';
import { Avatar } from '../common/Avatar';

interface Message {
  id: string;
  sender: 'agent' | 'user';
  text: string;
  timestamp: Date;
}

export const CaregiverSupportView: React.FC = () => {
  const { device } = useAppState();
  const { isOpen, openOverlay, closeOverlay } = useOverlay();
  const chatOpen = isOpen('chatDrawer');
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'agent',
      text: 'Hi Emmanuel, how can we help you today?',
      timestamp: new Date()
    }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatOpen]);

  // Focus textarea when drawer opens
  useEffect(() => {
    if (chatOpen) {
      setTimeout(() => textareaRef.current?.focus(), 100);
    }
  }, [chatOpen]);

  // NOTE: Escape to close is handled globally by OverlayContext — no local listener needed

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: chatMessage.trim(),
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMsg]);
    setChatMessage('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'; // reset height
    }

    // Auto-reply simulation
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now().toString() + '-reply',
        sender: 'agent',
        text: 'Thanks for reaching out! A support agent will respond shortly. For emergencies, please call +234 800 SAFEPULSE',
        timestamp: new Date()
      }]);
    }, 1500);
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setChatMessage(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  return (
    <>
      <div className="cg-dashboard-content animate-fade-in-up" style={{ paddingBottom: '60px', position: 'relative' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#212529', margin: '0 0 8px 0' }}>Help & Support</h1>
        <p style={{ color: '#6B7280', fontSize: '15px', margin: 0 }}>Get help with your SafePulse device or account.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px' }}>
        {/* CONTACT OPTIONS CARD */}
        <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '24px', border: '1px solid #E9ECEF' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', margin: '0 0 20px 0' }}>Contact Options</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Chat with Admin */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ChatCircle size={20} color="#3B82F6" weight="fill" />
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>Chat with Administrator</div>
                  <div style={{ fontSize: '13px', color: '#6B7280' }}>Typically responds within 2 hours</div>
                </div>
              </div>
              <button 
                onClick={() => openOverlay('chatDrawer')}
                style={{ 
                  borderRadius: '9999px', border: '1px solid #3B82F6', color: '#3B82F6', 
                  padding: '6px 16px', fontSize: '13px', fontWeight: 600, background: 'transparent', cursor: 'pointer' 
                }}
              >
                Start Chat
              </button>
            </div>

            <div style={{ height: '1px', background: '#F3F4F6' }} />

            {/* Email Support */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Envelope size={20} color="#6B7280" weight="fill" />
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>Email Support</div>
                  <div style={{ fontSize: '13px', color: '#6B7280' }}>support@safepulse.ng</div>
                </div>
              </div>
              <ArrowRight size={20} color="#9CA3AF" />
            </div>

            <div style={{ height: '1px', background: '#F3F4F6' }} />

            {/* Emergency Hotline */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={20} color="#10B981" weight="fill" />
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: '#111827' }}>Emergency Hotline</div>
                  <div style={{ fontSize: '13px', color: '#6B7280' }}>+234 800 SAFEPULSE</div>
                </div>
              </div>
              <button style={{ 
                background: '#10B981', color: 'white', borderRadius: '9999px', border: 'none',
                padding: '6px 16px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' 
              }}>
                Call Now
              </button>
            </div>
          </div>
        </div>

        {/* DEVICE INFO CARD */}
        <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '24px', border: '1px solid #E9ECEF' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', margin: '0 0 16px 0' }}>About This Device</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>App Version</div>
              <div style={{ fontSize: '15px', fontWeight: 500, color: '#111827', marginTop: '4px' }}>v1.0.0</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Device ID</div>
              <div style={{ fontSize: '15px', fontWeight: 500, color: '#111827', marginTop: '4px' }}>SP-DEV-8842</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Last Sync</div>
              <div style={{ fontSize: '15px', fontWeight: 500, color: '#111827', marginTop: '4px' }}>
                {new Date(device.lastHeartbeat).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} today
              </div>
            </div>
          </div>
        </div>
      </div>

      </div>

      {/* CHAT BACKDROP */}
      <div 
        className={`chat-backdrop ${chatOpen ? 'open' : ''}`}
        onMouseDown={() => closeOverlay()}
      />

      {/* CHAT DRAWER */}
      <div className={`chat-drawer ${chatOpen ? 'open' : ''}`}>
        
        {/* DRAWER HEADER */}
        <div style={{ 
          height: '64px', padding: '0 20px', borderBottom: '1px solid #F3F4F6', 
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#3B82F6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '14px' }}>
              S
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>SafePulse Support</div>
              <div style={{ fontSize: '11px', color: '#10B981' }}>Typically replies in 2 hours</div>
            </div>
          </div>
          <button 
            onClick={() => closeOverlay()} 
            className="chat-close-btn"
            style={{ 
              width: '32px', height: '32px', borderRadius: '50%', background: '#F3F4F6', border: 'none',
              cursor: 'pointer', color: '#6B7280', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* MESSAGES AREA */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {messages.map(msg => {
            const isUser = msg.sender === 'user';
            return (
              <div key={msg.id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
                {!isUser && (
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#3B82F6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', flexShrink: 0 }}>
                    S
                  </div>
                )}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <div style={{ 
                    background: isUser ? '#3B82F6' : '#F3F4F6', 
                    color: isUser ? 'white' : '#111827',
                    borderRadius: isUser ? '12px 12px 0px 12px' : '0px 12px 12px 12px', 
                    padding: '10px 14px', maxWidth: '260px', fontSize: '14px', lineHeight: 1.5,
                    wordWrap: 'break-word', overflowWrap: 'break-word', whiteSpace: 'pre-wrap'
                  }}>
                    {msg.text}
                  </div>
                  <div style={{ fontSize: '10px', color: '#9CA3AF', marginTop: '4px', textAlign: isUser ? 'right' : 'left' }}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* INPUT AREA */}
        <div style={{ 
          flexShrink: 0, padding: '16px 20px', borderTop: '1px solid #F3F4F6', 
          display: 'flex', gap: '10px', alignItems: 'flex-end', background: '#FFFFFF' 
        }}>
          <textarea 
            ref={textareaRef}
            placeholder="Type a message..." 
            value={chatMessage}
            onChange={handleTextareaInput}
            onKeyDown={handleTextareaKeyDown}
            style={{ 
              flex: 1, minHeight: '40px', maxHeight: '120px', resize: 'none', border: '1px solid #E9ECEF', 
              borderRadius: '20px', padding: '10px 16px', fontSize: '14px', color: '#111827', outline: 'none', 
              overflowY: 'auto', lineHeight: 1.4 
            }}
          />
          <button 
            onClick={handleSendMessage}
            disabled={!chatMessage.trim()}
            style={{ 
              width: '40px', height: '40px', borderRadius: '50%', background: chatMessage.trim() ? '#3B82F6' : '#E9ECEF', 
              color: 'white', border: 'none', cursor: chatMessage.trim() ? 'pointer' : 'not-allowed', display: 'flex', 
              alignItems: 'center', justifyContent: 'center', flexShrink: 0 
            }}
          >
            <PaperPlaneRight size={18} weight="fill" />
          </button>
        </div>
      </div>
      
      <style>
        {`
          .chat-backdrop {
            position: fixed;
            top: 0; left: 0;
            width: 100vw; height: 100vh;
            background: rgba(0,0,0,0.3);
            z-index: 999;
            opacity: 0;
            pointer-events: none;
            transition: opacity 250ms ease;
          }
          .chat-backdrop.open {
            opacity: 1;
            pointer-events: auto;
          }
          .chat-drawer {
            position: fixed;
            top: 0; right: 0;
            width: 380px; height: 100vh;
            background: #FFFFFF;
            border-left: 1px solid #E9ECEF;
            box-shadow: -4px 0 24px rgba(0,0,0,0.08);
            z-index: 1000;
            display: flex;
            flex-direction: column;
            transform: translateX(100%);
            transition: transform 250ms ease-out;
          }
          .chat-drawer.open {
            transform: translateX(0);
          }
          .chat-close-btn:hover { background: #E9ECEF !important; }
          textarea:focus { border-color: #3B82F6 !important; box-shadow: 0 0 0 3px rgba(59,130,246,0.1) !important; }
        `}
      </style>
    </>
  );
};
