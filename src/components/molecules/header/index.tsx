'use client';
import HeaderIcon from './header-icon';
import HeaderText from './header-text';
import { cn } from '@/lib';

const Header = ({
  className,
  textClassName,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}) => {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <HeaderIcon {...{ iconClassName }} />
      <HeaderText {...{ textClassName }} />
    </div>
  );
};

export default Header;
