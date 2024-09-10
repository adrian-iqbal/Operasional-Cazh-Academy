import React, { useMemo } from 'react';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

import { firstLastLetter } from '@/lib/helpers/string/first-last-letter';
import { useTheme } from 'next-themes';
import { MoonIcon, SunIcon } from '@/components/icons/cazh-icon';
import ChangePasswordModal from './change-password';
import useAuth from '@/lib/helpers/client/use-auth';

// const SectionItem = ({
//   icon,
//   text,
//   onClick,
//   className,
//   classNameIcon = 'w-4 h-4 text-icon',
// }: {
//   icon?: ReactNode;
//   text: string;
//   onClick?: () => void;
//   className?: string;
//   classNameIcon?: string;
// }) => {
//   const cloneIcon =
//     icon && cloneElement(icon as ReactElement, { className: classNameIcon });
//   return (
//     <button
//       onClick={onClick}
//       className={`w-full ${
//         icon ? 'py-2' : 'py-3'
//       } px-3 text-sm text-text-weaker flex items-center gap-2 ${className}`}
//     >
//       {icon && <div className="p-1">{cloneIcon}</div>}
//       <span>{text}</span>
//     </button>
//   );
// };

// const SectionGroup = ({
//   title,
//   children,
// }: {
//   title?: string;
//   children: ReactNode;
// }) => {
//   return (
//     <div>
//       {title && (
//         <p className="px-3 pt-3 pb-1 text-sm font-medium text-text-neutral-strong">
//           {title}
//         </p>
//       )}
//       <div>{children}</div>
//     </div>
//   );
// };

const ProfileSection = () => {
  // const [isShowModalChangePassword, setIsShowModalChangePassword] =
  // useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const { getUserAuthInfo, logout } = useAuth();
  const isLight = useMemo(() => resolvedTheme === 'light', [resolvedTheme]);
  const handleToggleTheme = () => {
    setTheme(isLight ? 'dark' : 'light');
  };

  return (
    <DropdownMenuContent className="w-72 mr-4 bg-nav-surface">
      <DropdownMenuLabel className="flex gap-2 items-center bg-background">
        <Avatar className="w-8 h-8">
          <AvatarFallback className="bg-foreground text-background text-xs">
            {firstLastLetter(getUserAuthInfo()?.name)}
          </AvatarFallback>
        </Avatar>

        <p>Signed in as {getUserAuthInfo()?.name}</p>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem
        onSelect={(e: Event) => e.preventDefault()}
        className="flex gap-3 px-3 cursor-pointer"
        onClick={(e: React.MouseEvent<HTMLDivElement>) => {
          e.stopPropagation();
          handleToggleTheme();
        }}
      >
        {isLight ? <MoonIcon /> : <SunIcon />}
        <p>Switch To {isLight ? 'Dark' : 'Light'} Mode</p>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem
        onSelect={(e: Event) => e.preventDefault()}
        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
        className="flex gap-3 px-3 cursor-pointer"
      >
        <ChangePasswordModal />
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem
        onSelect={(e: Event) => e.preventDefault()}
        onClick={(e: React.MouseEvent<HTMLDivElement>) => {
          e.stopPropagation();
          logout();
        }}
        className="flex gap-3 px-3 cursor-pointer"
      >
        <p>Logout</p>
      </DropdownMenuItem>
    </DropdownMenuContent>
  );
};

export default ProfileSection;
