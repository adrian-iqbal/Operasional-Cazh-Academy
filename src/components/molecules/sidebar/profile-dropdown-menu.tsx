import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useSidebar, useUser } from '@/hooks';
import { cn } from '@/lib';
import { getInitialName } from '@/lib/helpers';
import { Key, SignOut } from '@phosphor-icons/react/dist/ssr';
import { PropsWithChildren } from 'react';

export default function ProfileDropdownMenu({ children }: PropsWithChildren) {
  const { user, logOut } = useUser();
  const { collapsed } = useSidebar();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        {children || (
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-lg font-semibold">
              {getInitialName(user?.name)}
            </AvatarFallback>
          </Avatar>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="min-w-48"
        side="right"
        align="end"
        sideOffset={32}
      >
        <DropdownMenuLabel
          className={cn(
            'gap-2 items-center bg-background',
            collapsed ? 'flex' : 'flex laptop:hidden',
          )}
        >
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-foreground text-background text-xs">
              {getInitialName(user?.name)}
            </AvatarFallback>
          </Avatar>
          Signed in as {user?.name}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="block laptop:hidden" />
        <DropdownMenuItem className="text-muted-foreground gap-x-2">
          <Key size={20} weight="regular" />
          <span>Change Password</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => logOut()}
          className="gap-x-2 text-muted-foreground focus:text-text-danger focus:bg-status-weak-danger"
        >
          <SignOut size={20} weight="regular" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
