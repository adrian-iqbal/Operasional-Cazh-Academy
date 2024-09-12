'use client';
import { ReactNode, Suspense } from 'react';
import Sidebar from './sidebar';
import Footer from './footer';
import { useSidebar, useUser } from '@/hooks';
import Loading from '@/app/(dashboard)/loading';
import { cn } from '@/lib';
import { usePathname } from 'next/navigation';

export default function BaseLayout({ children }: { children: ReactNode }) {
  const { user } = useUser();
  const pathname = usePathname();
  const { collapsed } = useSidebar();

  if (!user || pathname === '/login' || pathname === '/logout') return children;

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Sidebar />
      <main
        className={cn(
          'transition-all',
          collapsed ? 'laptop:ml-20' : 'laptop:ml-64',
        )}
      >
        <div className="mx-auto">
          <Suspense fallback={<Loading />}>{children}</Suspense>
          {/* <Footer /> */}
        </div>
      </main>
    </div>
  );
}
