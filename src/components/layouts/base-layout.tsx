'use client';
import { ReactNode, Suspense } from 'react';
import Sidebar from './sidebar';
// import Footer from './footer';
import { useUser } from '@/hooks';
import Loading from '@/app/(dashboard)/loading';

export default function BaseLayout({ children }: { children: ReactNode }) {
  const { user } = useUser();

  if (!user) return children;

  return (
    <div className="min-h-screen w-full overflow-x-hidden overflow-y-hidden">
      <Sidebar />
      <main className="transition-all laptop:pl-64">
        <div className="mx-auto">
          <Suspense fallback={<Loading />}>{children}</Suspense>
          {/* <Footer /> */}
        </div>
      </main>
    </div>
  );
}
