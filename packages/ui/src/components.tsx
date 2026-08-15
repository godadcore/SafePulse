import React from 'react';

export const UiButton = ({ children, tone = 'primary', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'primary' | 'secondary' | 'ghost' }) => (
  <button
    {...props}
    className={`sp-btn sp-btn-${tone} ${props.className || ''}`.trim()}
  >
    {children}
  </button>
);

export const UiCard = ({ children, className = '', ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div {...props} className={`sp-card ${className}`.trim()}>
    {children}
  </div>
);

