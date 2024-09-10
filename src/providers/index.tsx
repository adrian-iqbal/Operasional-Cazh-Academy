'use client';

import { ReactNode } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from './theme-provider';
import { UserStoreProvider } from './user-store-provider';
import { Toaster } from '@/components/ui/toaster';

export default function Provider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <UserStoreProvider>
        <Toaster />
        <TooltipProvider>{children}</TooltipProvider>
      </UserStoreProvider>
    </ThemeProvider>
  );
}
