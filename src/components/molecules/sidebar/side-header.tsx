import Link from 'next/link';
import Header from '../header';
import { cn } from '@/lib';
import { useSidebar } from '@/hooks';
import { Sidebar } from '@phosphor-icons/react/dist/ssr';

export default function SideHeader() {
  const { collapsed, collapseSidebar } = useSidebar();
  return (
    <div className="flex justify-between items-center laptop:py-6 px-6 py-4 sticky top-0 bg-nav-surface group">
      <Link href="/">
        <Header
          iconClassName="w-7 h-7"
          textClassName={cn('h-4 transition-all', collapsed ? 'w-0' : 'w-16')}
        />
      </Link>
      <button
        className={!collapsed ? 'block' : 'hidden'}
        onClick={collapseSidebar}
      >
        <Sidebar
          className="text-xl text-muted-foreground hover:text-primary"
          weight="duotone"
        />
      </button>
    </div>
  );
}
