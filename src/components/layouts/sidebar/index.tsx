import Link from 'next/link';
import Header from '../../molecules/header';
import SidebarItem from './sidebar-item';
import useGetSidebarMenus from './hooks/use-sidebar-menus';
import { DoubleChevronLeftIcon } from '@/components/icons/cazh-icon';
import { MouseEvent as ReactMouseEvent } from 'react';

type Props = {
  isShowSidebar: boolean;
  hideSidebar: (e: ReactMouseEvent<HTMLButtonElement>) => void;
};

export default function Sidebar({ isShowSidebar, hideSidebar }: Props) {
  const appMenus = useGetSidebarMenus();
  return (
    <div className="group/sidebar relative hidden laptop:block">
      <aside
        className={` ${
          isShowSidebar ? 'laptop:ml-0' : '-ml-64 '
        } h-full min-h-screen transition-all !w-64 bg-nav-surface shadow-sm fixed top-0 bottom-0 left-0 overflow-y-auto flex flex-col z-20 border-r border-border`}
      >
        <Link
          className="py-3.5 laptop:py-5 laptop:px-6 px-3 flex items-center h-20"
          href="/"
        >
          <Header />
        </Link>
        <div className="my-5 px-2 relative">
          <ul className="space-y-2">
            {appMenus.map((app, index) => (
              <li key={index}>
                <div className="text-xs text-nav-text uppercase px-2 mb-5">
                  {app.title}
                </div>
                <ul className="space-y-1">
                  {app.menus.map((menu, index) => (
                    <li key={index}>
                      <SidebarItem {...menu} {...{ hideSidebar }} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </aside>
      {isShowSidebar && (
        <div className="hidden laptop:block group/hide-sidebar overflow-hidden border border-border rounded-full fixed left-60 top-6 z-30 shadow hover:shadow-md transition-all duration-150">
          <button
            onClick={hideSidebar}
            className="p-2 grid content-center hover:bg-accent group-hover/hide-sidebar:text-main-default bg-background"
          >
            <DoubleChevronLeftIcon className="w-4 h-4 text-icon group-hover/hide-sidebar:text-main-default" />
          </button>
        </div>
      )}
    </div>
  );
}
