import Link from 'next/link';
import Header from '../molecules/header';

export default function Sidebar() {
  return (
    <div className="group/sidebar relative hidden laptop:block">
      <aside
        className={`laptop:ml-0-ml-64 h-full min-h-screen transition-all !w-64 bg-nav-surface shadow-sm fixed top-0 bottom-0 left-0 overflow-y-auto flex flex-col z-20 border-r border-border/50`}
      >
        <Link
          className="py-3.5 laptop:py-5 laptop:px-6 px-3 flex items-center h-20"
          href="/"
        >
          <Header />
        </Link>
        <div className="my-5 px-2 relative">
          <ul className="space-y-2">
            {/* {navMenus.map((menu, index) => (
              <li key={index}>
                <SidebarItem {...menu} {...{ hideSidebar }} />
              </li>
            ))} */}
          </ul>
        </div>
      </aside>
    </div>
  );
}
