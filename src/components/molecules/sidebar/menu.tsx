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
import { DotOutline, Minus, Plus } from '@phosphor-icons/react/dist/ssr';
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
      title={label}
      className={cn(
        'flex items-center px-3 py-2 text-sm transition-all hover:text-primary',
        isNavbar ? 'gap-3.5 rounded-xl' : 'rounded-md',
        isActive || active
          ? (activeBackground && 'bg-primary/10') + ' text-primary'
          : 'text-muted-foreground',
        subMenu && !collapsed && !isNavbar && 'ml-4',
        subMenu ? 'gap-1' : 'gap-2.5',
        className,
      )}
    >
      {subMenu && <DotOutline className="size-5 flex-shrink-0" weight="fill" />}
      {Icon && !subMenu && (
        <Icon
          className={`size-5 flex-shrink-0 ${
            isActive || active ? 'text-primary' : ''
          }`}
          weight={isActive || active ? 'fill' : 'duotone'}
        />
      )}
      <ConditionalWrapper
        condition={!collapsed}
        wrapper={(children) => <span className="line-clamp-1">{children}</span>}
      >
        {label}
      </ConditionalWrapper>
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
    if (!tabMenu && href !== '/' && pathname.includes(href)) return true;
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
              'flex items-center px-3 py-2 text-sm transition-all',
              isNavbar
                ? 'gap-4 rounded-xl hover:text-foreground'
                : 'gap-3 rounded-md hover:text-primary',
              pathname.includes(href)
                ? 'text-primary'
                : 'text-muted-foreground',
              (!collapsed || isNavbar) && 'ml-4',
            )}
            title={label}
            iconPosition="start"
            closedIcon={<Plus className="size-4 flex-shrink-0" />}
            openIcon={<Minus className="size-4 flex-shrink-0" />}
          >
            <span className="line-clamp-1">{label}</span>
          </AccordionTrigger>
          {menus.map((menu) => (
            <AccordionContent key={menu.href}>
              <MenuLabel
                {...menu}
                {...{ isActive, activeBackground, isNavbar, subMenu }}
                active={pathname === menu.href}
                subMenu
                className={!collapsed || isNavbar ? 'ml-8' : 'ml-5'}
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
