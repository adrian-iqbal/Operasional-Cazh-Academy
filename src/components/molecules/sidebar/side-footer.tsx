import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useSidebar, useUser } from '@/hooks';
import { cn } from '@/lib';
import { getInitialName } from '@/lib/helpers';
import { CaretUpDown, PaperPlaneRight } from '@phosphor-icons/react/dist/ssr';
import ProfileDropdownMenu from './profile-dropdown-menu';

export default function SideFooter() {
  const { user } = useUser();
  const { collapsed, openSidebar } = useSidebar();

  return (
    <div
      className={cn(
        'flex flex-col justify-center p-4 pb-8 sticky bottom-0 gap-y-3 laptop:bg-gradient-to-t laptop:from-nav-surface laptop:to-nav-surface/10 filter backdrop-blur-md transition-all',
        collapsed ? 'items-center' : 'items-stretch',
      )}
    >
      {collapsed && (
        <Button
          className="hidden laptop:flex"
          variant="outline"
          size="icon"
          onClick={openSidebar}
        >
          <PaperPlaneRight />
        </Button>
      )}
      <ProfileDropdownMenu>
        <button
          className={cn(
            'flex items-center hover:bg-surface transition-all',
            collapsed
              ? 'w-12 rounded-full p-1'
              : 'w-full px-3 py-1.5 rounded-md justify-between',
          )}
        >
          <div className="flex">
            <Avatar className="flex h-10 w-10">
              <AvatarFallback className="grid h-10 w-10 place-content-center">
                {getInitialName(user?.name)}
              </AvatarFallback>
            </Avatar>
            <div
              className={cn(
                'ml-2.5 transition-all',
                collapsed ? 'scale-0' : 'scale-100',
              )}
            >
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs font-medium text-muted-foreground">
                {user?.email}
              </p>
            </div>
          </div>
          <CaretUpDown />
        </button>
      </ProfileDropdownMenu>
    </div>
  );
}
