'use client';
import { ReactNode, useState, MouseEvent as ReactMouseEvent } from 'react';
import Sidebar from './sidebar';
import { useBreakpoint } from '@/hooks';
import Footer from './footer';

export default function BaseLayout({ children }: { children: ReactNode }) {
  const isLaptop = useBreakpoint('laptop');
  const [isShowSidebar, setIsShowSidebar] = useState<boolean>(
    isLaptop ? true : false,
  );

  const showSidebar = (e: MouseEvent) => {
    e?.preventDefault?.();
    setIsShowSidebar(true);
  };

  const hideSidebar = (e: ReactMouseEvent<HTMLButtonElement>) => {
    e?.preventDefault?.();
    setIsShowSidebar(false);
  };
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Sidebar {...{ isShowSidebar, showSidebar, hideSidebar }} />
      <main
        className={`transition-all ${
          isShowSidebar ? 'laptop:pl-64' : 'laptop:pl-0'
        }`}
      >
        <div className="mx-auto">
          {children}
          <Footer />
        </div>
      </main>
    </div>
  );
}
