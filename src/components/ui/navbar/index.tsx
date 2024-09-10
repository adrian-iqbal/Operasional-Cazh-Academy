import {
  DropdownMenu,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { firstLastLetter } from '@/lib/helpers/string/first-last-letter';
import { ChevronSelectorVerticalIcon } from '@/components/icons/cazh-icon';
import ProfileSection from './profile-section';
import useAuth from '@/lib/helpers/client/use-auth';
import { Button } from '../button';

type Props = {
  title: string;
};

const Navbar = ({ title }: Props) => {
  const { getUserAuthInfo } = useAuth();

  return (
    <div className="static laptop:sticky top-0 right-0 z-[2]">
      <nav className="mb-4 mx-auto border-b border-border bg-nav-surface">
        <div className="laptop:py-4 laptop:px-6 mobileS:px-3 mobileS:py-2 flex justify-between h-20 items-center">
          <h1 className="font-semibold uppercase tracking-wide laptop:text-2xl mobileS:text-lg">
            {title}
          </h1>
          <div className="flex tablet:divide-x-[1px] tablet:divide-solid divide-gray-300/25 space-x-4">
            <div className="flex items-center pl-6 ">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant={'ghost'}
                    className="flex gap-4 justify-center items-center h-14"
                  >
                    <Avatar>
                      <AvatarFallback className="bg-foreground text-background">
                        {firstLastLetter(getUserAuthInfo()?.name)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="title flex gap-2 justify-center items-center">
                      <p className="laptop:block mobileS:hidden">
                        {getUserAuthInfo()?.name}
                      </p>
                      <ChevronSelectorVerticalIcon className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>

                <ProfileSection />
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
