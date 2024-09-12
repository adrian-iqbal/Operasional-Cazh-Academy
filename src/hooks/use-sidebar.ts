'use client';

import { useSidebarStore } from '@/providers/sidebar-store-provider';

export default function useSidebar() {
  const value = useSidebarStore((state) => state);

  return value;
}
