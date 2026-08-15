import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type OverlayName =
  | 'profileDropdown'
  | 'managePlanModal'
  | 'paymentModal'
  | 'cancelModal'
  | 'chatDrawer'
  | null;

interface OverlayContextType {
  activeOverlay: OverlayName;
  openOverlay: (name: NonNullable<OverlayName>) => void;
  closeOverlay: () => void;
  isOpen: (name: NonNullable<OverlayName>) => boolean;
}

const OverlayContext = createContext<OverlayContextType | undefined>(undefined);

export const OverlayProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeOverlay, setActiveOverlay] = useState<OverlayName>(null);

  const openOverlay = useCallback((name: NonNullable<OverlayName>) => {
    setActiveOverlay(name);
  }, []);

  const closeOverlay = useCallback(() => {
    setActiveOverlay(null);
  }, []);

  const isOpen = useCallback(
    (name: NonNullable<OverlayName>) => activeOverlay === name,
    [activeOverlay]
  );

  // Global Escape key handler — always closes whatever overlay is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeOverlay !== null) {
        closeOverlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeOverlay, closeOverlay]);

  return (
    <OverlayContext.Provider value={{ activeOverlay, openOverlay, closeOverlay, isOpen }}>
      {children}
    </OverlayContext.Provider>
  );
};

export const useOverlay = () => {
  const ctx = useContext(OverlayContext);
  if (!ctx) throw new Error('useOverlay must be used within an OverlayProvider');
  return ctx;
};
