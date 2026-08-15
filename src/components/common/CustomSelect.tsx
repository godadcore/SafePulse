import React, { useState, useRef, useEffect } from 'react';
import { CaretDown, Check } from '@phosphor-icons/react';

export interface SelectOption {
  value: string;
  label: string;
}

interface Props {
  options: SelectOption[];
  value: string;
  onChange: (val: string) => void;
}

export const CustomSelect: React.FC<Props> = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(o => o.value === value) || options[0];

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      window.addEventListener('keydown', handleEscape);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      {/* TRIGGER BUTTON */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '11px 16px',
          background: '#FFFFFF',
          border: isOpen ? '1px solid #3B82F6' : '1px solid #E9ECEF',
          borderRadius: '10px',
          cursor: 'pointer',
          fontSize: '14px',
          color: '#111827',
          boxShadow: isOpen ? '0 0 0 3px rgba(59,130,246,0.1)' : 'none',
          boxSizing: 'border-box'
        }}
      >
        <span>{selectedOption?.label}</span>
        <CaretDown 
          size={16} 
          color="#9CA3AF" 
          style={{ 
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 200ms ease'
          }} 
        />
      </div>

      {/* DROPDOWN PANEL */}
      {isOpen && (
        <div 
          className="animate-dropdown-enter"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            background: '#FFFFFF',
            border: '1px solid #E9ECEF',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            zIndex: 50,
            overflow: 'hidden'
          }}
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <div
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className="custom-select-option"
                style={{
                  padding: '11px 16px',
                  fontSize: '14px',
                  color: isSelected ? '#3B82F6' : '#374151',
                  background: isSelected ? '#EFF6FF' : '#FFFFFF',
                  fontWeight: isSelected ? 500 : 400,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>{opt.label}</span>
                {isSelected && <Check size={16} color="#3B82F6" weight="bold" />}
              </div>
            );
          })}
        </div>
      )}

      <style>
        {`
          .animate-dropdown-enter {
            animation: dropdownEnter 150ms ease-out forwards;
          }
          @keyframes dropdownEnter {
            from { opacity: 0; transform: translateY(-6px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .custom-select-option:hover {
            background: #F3F4F6 !important;
            color: #111827 !important;
          }
        `}
      </style>
    </div>
  );
};
