"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MenuItemProps } from "@/types/menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "@/hooks";
import Menu from "./menu";

export default function MenuItem({
  Icon,
  href,
  label,
  subMenus,
  isNavbar = false,
}: MenuItemProps & {
  isNavbar?: boolean;
}) {
  const pathname = usePathname();
  const { collapsed } = useSidebar();

  const isActiveRoute = (menuPath: string) => {
    if (pathname === menuPath) return true;

    if (menuPath !== "/" && pathname.startsWith(`${menuPath}/`)) {
      const remainingPath = pathname.slice(menuPath.length + 1);
      const nextSegment = remainingPath.split("/")[0];
      return subMenus?.some((sub) => sub.href.includes(nextSegment)) ?? false;
    }

    return false;
  };

  if ((subMenus && !collapsed) || (subMenus && isNavbar)) {
    return (
      <Accordion type="single" collapsible>
        <AccordionItem value={href} key={href}>
          <AccordionTrigger
            className={cn(
              "flex items-center px-3 py-2 text-sm transition-all",
              isNavbar
                ? "gap-4 rounded-xl hover:text-foreground"
                : "gap-3 rounded-md hover:text-primary",
              isActiveRoute(href) ? "text-primary" : "text-muted-foreground"
            )}
            title={label}
          >
            <div className="flex gap-x-2">
              <Icon className="size-5 flex-shrink-0" weight="duotone" />
              <span className="line-clamp-1">{label}</span>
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

  if (subMenus && collapsed) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger className="focus:outline-none">
          <Menu
            {...{ href, Icon, label, isNavbar, collapsed }}
            active={isActiveRoute(href)}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-64" side="right" sideOffset={8}>
          {subMenus.map((sub) => (
            <DropdownMenuItem asChild className="p-0" key={sub.label}>
              <Menu {...sub} subMenu activeBackground={false} />
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Menu
      {...{ href, Icon, label, isNavbar, collapsed }}
      active={isActiveRoute(href)}
    />
  );
}
