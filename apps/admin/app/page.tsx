"use client";

import { AppStateProvider } from '../../../src/context/AppStateContext';
import { AdminPortal } from '../../../src/components/admin/AdminPortal';

export default function Page() {
  return (
    <AppStateProvider>
      <AdminPortal />
    </AppStateProvider>
  );
}
