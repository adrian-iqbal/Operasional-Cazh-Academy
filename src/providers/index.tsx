'use client';

import { ReactNode } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from './theme-provider';
import { UserStoreProvider } from './user-store-provider';
import { Toaster } from '@/components/ui/toaster';
import { SidebarStoreProvider } from './sidebar-store-provider';

export default function Provider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <UserStoreProvider>
        <SidebarStoreProvider>
          <Toaster />
          <TooltipProvider>{children}</TooltipProvider>
        </SidebarStoreProvider>
      </UserStoreProvider>
    </ThemeProvider>
  );
}
