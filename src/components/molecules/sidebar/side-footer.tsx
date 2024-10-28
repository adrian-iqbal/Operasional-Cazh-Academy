import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useSidebar, useUser } from "@/hooks";
import { cn } from "@/lib";
import { getInitialName } from "@/lib/helpers";
import { PaperPlaneRight, SignOut } from "@phosphor-icons/react/dist/ssr";
import ProfileDropdownMenu from "./profile-dropdown-menu";

export default function SideFooter() {
  const { user, logOut } = useUser();
  const { collapsed, openSidebar } = useSidebar();

  return (
    <div className="flex flex-col justify-center p-4 sticky bottom-0 laptop:bg-gradient-to-t laptop:from-nav-surface laptop:to-nav-surface/10 filter backdrop-blur-md transition-all">
      {collapsed && (
        <Button
          className="mb-4 scale-0 group-hover:scale-100 transition-all group-hover:laptop:flex self-center"
          variant="outline"
          size="icon"
          onClick={openSidebar}
        >
          <PaperPlaneRight />
        </Button>
      )}
      <div
        className={cn([
          "flex gap-3",
          collapsed
            ? "tablet:flex-col"
            : "flex-row justify-between items-center",
        ])}
      >
        <ProfileDropdownMenu>
          <Avatar className="h-10 w-10 m-1 transition-all">
            <AvatarFallback className="grid h-10 w-10 place-content-center bg-surface-raised hover:bg-surface-lowered">
              {getInitialName(user?.name)}
            </AvatarFallback>
          </Avatar>
        </ProfileDropdownMenu>
        <Button
          onClick={logOut}
          variant="ghost"
          className="hover:bg-destructive/10 border-destructive/10 hover:border hover:border-destructive/15 self-center"
          size="icon"
        >
          <SignOut className="text-text-error text-xl" weight="duotone" />
        </Button>
      </div>
    </div>
  );
}
