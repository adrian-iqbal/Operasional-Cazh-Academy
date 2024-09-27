'use client';
import { ReactNode, Suspense } from 'react';
import Sidebar from './sidebar';
import { useSidebar, useUser } from '@/hooks';
import { cn } from '@/lib';
import { usePathname } from 'next/navigation';
import { Spinner } from '../ui/spinner';
import { CommandMenu } from './command-menu';

export default function BaseLayout({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const pathname = usePathname();
  const { collapsed } = useSidebar();

  if (!user || pathname === '/login' || pathname === '/logout') return children;

  return (
    <>
      <Sidebar />
      <main
        className={cn(
          'transition-all',
          collapsed ? 'laptop:ml-20' : 'laptop:ml-64',
        )}
      >
        <div className="mx-auto -z-10">
          <Suspense fallback={<Spinner size={32} />}>
            {children}
            <CommandMenu />
          </Suspense>
        </div>
      </main>
    </>
  );
}
