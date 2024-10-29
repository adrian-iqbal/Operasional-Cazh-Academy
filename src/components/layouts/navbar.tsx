"use client";

import { List, SignOut } from "@phosphor-icons/react/dist/ssr";
import menu from "@/constants/menu";
import Link from "next/link";
import Header from "../molecules/header";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import { MenuItem, ProfileDropdownMenu } from "../molecules";
import { Button } from "../ui/button";
import { useUser } from "@/hooks";

const CommandTrigger = () => {
  const isMac =
    typeof window !== "undefined" && navigator?.userAgent?.includes?.("Mac");

  return (
    <div className="hidden laptop:flex">
      <kbd className="pointer-events-none inline-flex h-6 select-none items-center gap-1 rounded border bg-surface-raised px-1.5 font-mono text-[12px] font-medium text-muted-foreground opacity-100">
        {isMac ? (
          <span className="text-base">⌘</span>
        ) : (
          <span className="text-xs">Ctrl</span>
        )}
        {" + "}K
      </kbd>
    </div>
  );
};

export default function Navbar({ title }: { title?: string }) {
  const { logOut } = useUser();

  return (
    <div className="border-b border-b-border/40 bg-nav-surface/75 !sticky !top-0 z-50 backdrop-blur-lg backdrop-filter">
      <header className="max-w-screen-desktopL laptop:px-8 px-6 mx-auto flex items-center justify-between !h-16">
        <h3 className="laptop:text-xl text-lg font-semibold">{title}</h3>
        <Sheet>
          <div className="flex laptop:hidden items-center gap-x-2.5">
            <SheetTrigger asChild>
              <List size={24} weight="regular" />
            </SheetTrigger>
          </div>
          <SheetContent side="left" className="flex flex-col">
            <Link className="pb-4 sticky top-0 bg-background" href="/">
              <Header iconClassName="w-7 h-7" textClassName="w-16 h-4" />
            </Link>
            <nav className="grid gap-2 text-lg font-medium overflow-y-scroll">
              {menu.map((data, index) => (
                <MenuItem key={index} {...data} isNavbar />
              ))}
            </nav>
            <div className="mt-auto sticky bottom-0 pb-4 bg-background">
              <div className="flex items-center justify-between">
                <ProfileDropdownMenu />
                <Button
                  onClick={logOut}
                  variant="outline"
                  className="hover:bg-destructive/10 bg-destructive/5 border-destructive/10 hover:border hover:border-destructive/15 self-center"
                  size="icon"
                >
                  <SignOut
                    className="text-text-error text-xl"
                    weight="duotone"
                  />
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <CommandTrigger />
      </header>
    </div>
  );
}
