'use client';

import Link from 'next/link';
import menu from '@/constants/menu';
import MenuItem from '../molecules/menu-item';
import Header from '../molecules/header';
import { Button } from '../ui/button';
import { Sidebar as SidebarIcon } from '@phosphor-icons/react/dist/ssr';

export default function Sidebar() {
  return (
    <aside className="fixed left-0 z-20 hidden h-full w-64 border-r border-r-muted bg-nav-surface lg:block">
      <div className="flex h-full max-h-screen flex-col gap-4 overflow-y-scroll no-scrollbar">
        <div className="flex justify-between items-center laptop:py-6 px-6 py-4 sticky top-0 bg-nav-surface">
          <Link href="/">
            <Header iconClassName="w-7 h-7" textClassName="w-16 h-4" />
          </Link>
          <Button className="-mr-6" variant="ghost">
            <SidebarIcon
              className="text-xl text-muted-foreground hover:text-primary"
              weight="duotone"
            />
          </Button>
        </div>
        <div className="flex-1">
          <nav className="grid items-start gap-y-3.5 px-2 text-sm font-medium lg:px-4">
            {menu.map((data, index) => (
              <MenuItem key={index} {...data} />
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}
