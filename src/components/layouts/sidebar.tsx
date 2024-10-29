'use client';

import menu from '@/constants/menu';
import { cn } from '@/lib';
import { useSidebar } from '@/hooks';
import { MenuItem, SideFooter, SideHeader } from '../molecules';

export default function Sidebar() {
  const { collapsed } = useSidebar();
  return (
    <aside
      className={cn(
        'fixed left-0 z-20 hidden h-screen border-r border-r-border/25 bg-nav-surface laptop:block transition-all duration-300 group',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <div className="flex h-full flex-col gap-4 overflow-y-scroll no-scrollbar">
        <SideHeader />
        <div className="flex-1">
          <nav
            className={cn(
              'grid gap-y-2.5 px-2 text-sm font-medium lg:px-4',
              collapsed && 'place-items-center',
            )}
          >
            {menu.map((data, index) => (
              <MenuItem key={index} {...{ collapsed }} {...data} />
            ))}
          </nav>
        </div>
        <SideFooter />
      </div>
    </aside>
  );
}
