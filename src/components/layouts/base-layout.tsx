import { ReactNode } from 'react';
import Sidebar from './sidebar';

export default function BaseLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Sidebar />
      <main className="lg:ml-64">
        <div className="mx-auto max-w-screen-xl">{children}</div>
      </main>
    </div>
  );
}
