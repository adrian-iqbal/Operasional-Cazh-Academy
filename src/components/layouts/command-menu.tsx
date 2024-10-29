import React, { useMemo } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/command";
import menu from "@/constants/menu";
import { MenuItemProps } from "@/types/menu";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const menuList = useMemo(() => {
    const flatMenu = menu.reduce((acc: MenuItemProps[], item) => {
      if (item.subMenus) {
        if (item.label === "User Management") {
          const flattenedSubMenus = item.subMenus.map((subMenu) => ({
            ...subMenu,
            label: `${subMenu.label} Management`,
          }));
          return [...acc, ...flattenedSubMenus];
        }

        const flattenedSubMenus = item.subMenus.map((subMenu) => ({
          ...subMenu,
          label: `${subMenu.label} ${item.label}`,
        }));
        return [...acc, ...flattenedSubMenus];
      }

      return [...acc, item];
    }, []);

    return flatMenu;
  }, []);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Menu">
          {menuList.map(({ Icon, label, href }) => (
            <Link {...{ href }} key={label}>
              <CommandItem
                className="flex items-center gap-x-2.5"
                value={label}
                onSelect={() => {
                  runCommand(() => router.push(href));
                }}
              >
                <Icon weight="duotone" />
                <span>{label}</span>
              </CommandItem>
            </Link>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
