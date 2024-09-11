import { CazhLogoColor } from '@/assets/svg';
import { cn } from '@/lib';

const HeaderIcon = ({ iconClassName }: { iconClassName?: string }) => {
  return <CazhLogoColor className={cn('h-10 w-10', iconClassName)} />;
};

export default HeaderIcon;
