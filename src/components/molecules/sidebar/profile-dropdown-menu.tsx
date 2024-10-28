import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar, useUser } from "@/hooks";
import { getInitialName } from "@/lib/helpers";
import formatTitleCase from "@/lib/helpers/format-title-case";
import { Key, Sun, Moon } from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "next-themes";
import { PropsWithChildren } from "react";

export default function ProfileDropdownMenu({ children }: PropsWithChildren) {
  const { user } = useUser();
  const { collapsed } = useSidebar();
  const { theme, setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none w-auto">
        {children || (
          <Avatar className="h-12 w-12">
            <AvatarFallback className="text-lg font-semibold bg-surface">
              {getInitialName(user?.name)}
            </AvatarFallback>
          </Avatar>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-56"
        side="right"
        align="end"
        sideOffset={collapsed || !children ? 32 : 16}
      >
        <DropdownMenuLabel className={"flex gap-2 items-center bg-surface"}>
          <Avatar className="w-10 h-10">
            <AvatarFallback className="text-sm">
              {getInitialName(user?.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col ml-1">
            <span className="text-sm font-medium">{user?.name}</span>
            <span className="text-xs font-normal text-text-weak">
              {user?.email}
            </span>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-muted-foreground gap-x-2 px-4 py-2.5 m-1.5"
          onClick={() => setTheme(theme == "dark" ? "light" : "dark")}
        >
          {theme == "light" && <Moon size={20} weight="regular" />}
          {theme == "dark" && <Sun size={20} weight="regular" />}
          Switch To {formatTitleCase(theme == "dark" ? "light" : "dark")} Mode
        </DropdownMenuItem>
        <DropdownMenuItem className="text-muted-foreground gap-x-2 px-4 py-2.5 m-1.5">
          <Key size={20} weight="regular" />
          <span>Change Password</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
