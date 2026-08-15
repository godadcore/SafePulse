"use client";

import dynamic from 'next/dynamic';
import { AppStateProvider } from '../../../src/context/AppStateContext';

const ArcConsole = dynamic(
  () => import('../../../src/components/operator/ArcConsole').then((mod) => mod.ArcConsole),
  {
    ssr: false,
    loading: () => (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#F8F9FA', color: '#374151', fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 18, fontWeight: 800 }}>SafePulse ARC</div>
          <div style={{ marginTop: 8, fontSize: 14 }}>Loading control room...</div>
        </div>
      </div>
    ),
  }
);

export default function Page() {
  return (
    <AppStateProvider>
      <ArcConsole />
    </AppStateProvider>
  );
}
