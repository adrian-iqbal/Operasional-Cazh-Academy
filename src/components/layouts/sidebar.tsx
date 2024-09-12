'use client';

import Link from 'next/link';
import menu from '@/constants/menu';
import MenuItem from '../molecules/menu-item';
import Header from '../molecules/header';
import { Sidebar as SidebarIcon } from '@phosphor-icons/react/dist/ssr';
import { useState } from 'react';
import { cn } from '@/lib';
export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <aside
      className={cn(
        'fixed left-0 z-20 hidden h-screen border-r border-r-muted bg-nav-surface lg:block transition-all duration-300',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <div className="flex h-full flex-col gap-4 overflow-y-scroll no-scrollbar">
        <div className="flex justify-between items-center laptop:py-6 px-6 py-4 sticky top-0 bg-nav-surface">
          <Link href="/">
            <Header
              hideText={collapsed}
              iconClassName="w-7 h-7"
              textClassName="w-16 h-4 transition-all"
            />
          </Link>
          <button
            className={!collapsed ? 'block' : 'hidden'}
            onClick={() => setCollapsed((v) => !v)}
          >
            <SidebarIcon
              className="text-xl text-muted-foreground hover:text-primary"
              weight="duotone"
            />
          </button>
        </div>
        <div className="flex-1">
          <nav
            className={cn(
              'grid gap-y-3.5 px-2 text-sm font-medium lg:px-4',
              collapsed && 'place-items-center',
            )}
          >
            {menu.map((data, index) => (
              <MenuItem key={index} {...{ collapsed }} {...data} />
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
