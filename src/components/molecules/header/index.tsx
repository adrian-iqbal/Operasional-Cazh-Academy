'use client';
import HeaderIcon from './header-icon';
import HeaderText from './header-text';
import { cn } from '@/lib';

const Header = ({ className }: { className?: string }) => {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <HeaderIcon />
      <HeaderText />
    </div>
  );
};

export default Header;
