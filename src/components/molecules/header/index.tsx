'use client';
import HeaderIcon from './header-icon';
import HeaderText from './header-text';
import { cn } from '@/lib';

const Header = ({
  className,
  textClassName,
  iconClassName,
  hideText = false,
}: {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  hideText?: boolean;
}) => {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <HeaderIcon {...{ iconClassName }} />
      {!hideText && <HeaderText {...{ textClassName }} />}
    </div>
  );
};

export default Header;
