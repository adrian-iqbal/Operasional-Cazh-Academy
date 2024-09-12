'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useMemo } from 'react';
import { MenuItemProps, MenuItemType } from '@/types/menu';

const Menu = ({
  Icon,
  href,
  label,
  isNavbar = false,
  subMenu,
  tabMenu,
  collapsed,
}: MenuItemType & {
  isNavbar?: boolean;
  subMenu?: boolean;
  collapsed?: boolean;
}) => {
  const pathname = usePathname();
  const isActive = useMemo(() => {
    if (tabMenu && pathname.startsWith(href + '/')) return true;
    return Boolean(href === pathname);
  }, [tabMenu, href, pathname]);

  return (
    <Link
      href={href ?? '/'}
      className={cn(
        'flex items-center px-3 py-2 text-sm transition-all',
        isNavbar
          ? 'mx-[-0.65rem] gap-4 rounded-xl hover:text-foreground'
          : 'gap-3 rounded-md hover:text-primary',
        isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground',
        subMenu ? 'ml-4' : '',
      )}
    >
      <Icon
        className={`h-5 w-5 ${isActive ? 'text-primary' : ''}`}
        weight={isActive ? 'fill' : 'duotone'}
      />
      {!collapsed ? label : null}
    </Link>
  );
};

export default function MenuItem({
  Icon,
  href,
  label,
  subMenus,
  isNavbar = false,
  collapsed,
}: MenuItemProps & {
  isNavbar?: boolean;
  collapsed?: boolean;
}) {
  const pathname = usePathname();

  if (subMenus && !collapsed) {
    return (
      <Accordion type="single" collapsible>
        <AccordionItem value={href} key={href}>
          <AccordionTrigger
            className={cn(
              'flex items-center px-3 py-2 text-sm transition-all',
              isNavbar
                ? 'mx-[-0.65rem] gap-4 rounded-xl hover:text-foreground'
                : 'gap-3 rounded-md hover:text-primary',
              pathname.includes(href)
                ? 'text-primary'
                : 'text-muted-foreground',
            )}
          >
            <div className="flex gap-x-3">
              <Icon className="h-5 w-5" weight="duotone" />
              {label}
            </div>
          </AccordionTrigger>
          {subMenus.map((sub) => (
            <AccordionContent key={sub.href}>
              <Menu {...sub} subMenu />
            </AccordionContent>
          ))}
        </AccordionItem>
      </Accordion>
    );
  }

  return <Menu {...{ href, Icon, label, isNavbar, collapsed }} />;
}
