'use client';
import React, { useState } from 'react';

import { useBreakpoint } from '@/hooks';
import { usePathname, useRouter } from 'next/navigation';
import { Collapse } from 'react-collapse';
import { SVGProps, MouseEvent as ReactMouseEvent } from 'react';

import { SubMenuType } from './hooks/use-sidebar-menus';

type SidebarItemType = {
  link: string;
  title?: string | undefined;
  Icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  ActiveIcon?: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  hideSidebar: (e: ReactMouseEvent<HTMLButtonElement>) => void;
  subMenus?: SubMenuType[];
};

const SidebarItem = ({
  link,
  title,
  Icon,
  ActiveIcon,
  hideSidebar,
  subMenus,
}: SidebarItemType) => {
  const pathname = usePathname();
  const { push } = useRouter();
  const isLaptop = useBreakpoint('laptop');
  const pathnameArray = link !== '/' && pathname.includes(link);
  const isActive = Boolean(pathnameArray) || Boolean(link === pathname);
  const [isSubMenuShow, setIsSubMenuShow] = useState<boolean>(false);

  interface HandleNavigateEvent extends React.MouseEvent<HTMLButtonElement> {}

  const handleNavigate = (e: HandleNavigateEvent) => {
    if (subMenus?.length) {
      return setIsSubMenuShow(!isSubMenuShow);
    }
    !isLaptop && hideSidebar(e);
    push(link);
  };

  const handleNavigateSubMenu = (subMenuLink: string) => {
    push(subMenuLink);
  };

  const MenuIcon = () => {
    const className = `${
      isActive ? 'text-foreground' : 'text-icon group-hover:text-accent'
    } w-4 h-4`;

    if (isActive && ActiveIcon) {
      return <ActiveIcon {...{ className }} />;
    }
    return <Icon {...{ className }} />;
  };

  return (
    <div>
      <button
        onClick={handleNavigate}
        className={`group flex items-center gap-2 w-full p-2.5 rounded-md transition-all duration-100 ${
          isActive ? 'bg-accent' : 'hover:bg-accent/[0.1]'
        } `}
      >
        <MenuIcon />
        <span
          className={`text-sm ${
            isActive ? 'text-foreground' : 'text-icon group-hover:text-accent'
          }`}
        >
          {title}
        </span>
      </button>
      {subMenus && (
        <Collapse isOpened={isSubMenuShow}>
          <ul className="ml-5 border-b border-border">
            {subMenus?.map((subMenu, index) => {
              const isSubMenuActive = Boolean(subMenu.link === pathname);
              return (
                <li key={index}>
                  <button
                    onClick={() => handleNavigateSubMenu(subMenu.link)}
                    className={`flex items-center space-x-1.5 w-full p-2.5 rounded-md transition-all duration-100 hover:bg-accent/[0.1] group/submenu ${
                      isSubMenuActive && 'bg-accent/[0.1]'
                    }`}
                  >
                    <span
                      className={`text-sm group-hover/submenu:text-accent ${
                        isSubMenuActive && 'text-accent'
                      }`}
                    >
                      {subMenu.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Collapse>
      )}
    </div>
  );
};

export default SidebarItem;
