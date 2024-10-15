'use client';

import { ConditionalWrapper } from '@/components/layouts';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useSidebar } from '@/hooks';
import { cn } from '@/lib';
import { MenuItemType } from '@/types/menu';
import { Minus, Plus } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

type Props = MenuItemType & {
  isNavbar?: boolean;
  subMenu?: boolean;
  active?: boolean;
  activeBackground?: boolean;
};

const TooltipWrapper = ({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) => (
  <Tooltip>
    <TooltipTrigger asChild>{children}</TooltipTrigger>
    <TooltipContent side="right">{label}</TooltipContent>
  </Tooltip>
);

const MenuLabel = ({
  href,
  label,
  Icon,
  className,
  active,
  activeBackground,
  isNavbar,
  subMenu,
  isActive,
}: Partial<Props> & { className?: string; isActive: boolean }) => {
  const { collapsed } = useSidebar();

  return (
    <Link
      href={href ?? '/'}
      className={cn(
        'flex items-center px-3 py-2 text-sm transition-all hover:text-primary',
        isNavbar ? 'gap-4 rounded-xl' : 'gap-3 rounded-md',
        isActive || active
          ? (activeBackground && 'bg-primary/10') + ' text-primary'
          : 'text-muted-foreground',
        subMenu && !collapsed && !isNavbar && 'ml-4',
        className,
      )}
    >
      {Icon && (
        <Icon
          className={`h-5 w-5 ${isActive || active ? 'text-primary' : ''}`}
          weight={isActive || active ? 'fill' : 'duotone'}
        />
      )}
      {label || ''}
    </Link>
  );
};

const Menu = ({
  Icon,
  href,
  label,
  isNavbar = false,
  subMenu,
  tabMenu,
  active = false,
  activeBackground = true,
  menus,
}: Props) => {
  const { collapsed } = useSidebar();

  const pathname = usePathname();
  const isActive = useMemo(() => {
    if (tabMenu && pathname.startsWith(href + '/')) return true;
    return Boolean(href === pathname);
  }, [tabMenu, href, pathname]);

  const text = useMemo(() => {
    if (!subMenu && !isNavbar) {
      return !collapsed ? label : null;
    }
    return label;
  }, [label, subMenu, collapsed, isNavbar]);

  if (!tabMenu && subMenu && menus && menus.length > 0) {
    return (
      <Accordion type="single" collapsible>
        <AccordionItem value={href} key={href}>
          <AccordionTrigger
            className={cn(
              'flex items-center px-3 py-2 text-sm transition-all ml-4',
              isNavbar
                ? 'gap-4 rounded-xl hover:text-foreground'
                : 'gap-3 rounded-md hover:text-primary',
              pathname.includes(href)
                ? 'text-primary'
                : 'text-muted-foreground',
            )}
            closedIcon={<Plus />}
            openIcon={<Minus />}
          >
            <div className="flex gap-x-3">
              <Icon className="h-5 w-5" weight="duotone" />
              {label}
            </div>
          </AccordionTrigger>
          {menus.map((menu) => (
            <AccordionContent key={menu.href}>
              <MenuLabel
                {...menu}
                {...{ isActive, active, activeBackground, isNavbar, subMenu }}
              />
            </AccordionContent>
          ))}
        </AccordionItem>
      </Accordion>
    );
  }

  return (
    <ConditionalWrapper
      condition={collapsed || !(subMenu && collapsed)}
      wrapper={(children) => (
        <TooltipWrapper {...{ children }} label={text as string} />
      )}
    >
      <MenuLabel
        label={text as string}
        {...{
          href,
          Icon,
          isActive,
          active,
          activeBackground,
          isNavbar,
          subMenu,
        }}
      />
    </ConditionalWrapper>
  );
};

export default Menu;
