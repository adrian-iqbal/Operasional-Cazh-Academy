'use client';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useSidebar } from '@/hooks';
import { cn } from '@/lib';
import { MenuItemType } from '@/types/menu';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

const Menu = ({
  Icon,
  href,
  label,
  isNavbar = false,
  subMenu,
  tabMenu,
  active = false,
}: MenuItemType & {
  isNavbar?: boolean;
  subMenu?: boolean;
  active?: boolean;
}) => {
  const { collapsed } = useSidebar();

  const pathname = usePathname();
  const isActive = useMemo(() => {
    if (tabMenu && pathname.startsWith(href + '/')) return true;
    return Boolean(href === pathname);
  }, [tabMenu, href, pathname]);

  const text = useMemo(() => {
    if (!subMenu && !isNavbar) {
      return !collapsed ? label : null;
    } else {
      return label;
    }
  }, [label, subMenu, collapsed, isNavbar]);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={href ?? '/'}
          className={cn(
            'flex items-center px-3 py-2 text-sm transition-all',
            isNavbar
              ? 'mx-[-0.65rem] gap-4 rounded-xl hover:text-foreground'
              : 'gap-3 rounded-md hover:text-primary',
            isActive || active
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground',
            subMenu && !collapsed && !isNavbar && 'ml-4',
          )}
        >
          <Icon
            className={`h-5 w-5 ${isActive || active ? 'text-primary' : ''}`}
            weight={isActive || active ? 'fill' : 'duotone'}
          />
          {text}
        </Link>
      </TooltipTrigger>
      <TooltipContent
        className={cn((!collapsed || (subMenu && collapsed)) && 'hidden')}
        side="right"
      >
        <span>{label}</span>
      </TooltipContent>
    </Tooltip>
  );
};

export default Menu;
