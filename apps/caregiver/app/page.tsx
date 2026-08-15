"use client";

import { AppStateProvider } from '../../../src/context/AppStateContext';
import { CaregiverPortal } from '../../../src/components/caregiver/CaregiverPortal';

export default function Page() {
  return (
    <AppStateProvider>
      <CaregiverPortal />
    </AppStateProvider>
  );
}
