import { CazhTextColor, CazhTextWhite } from '@/assets/svg';
import { useTheme } from 'next-themes';

const HeaderText = ({ textClassName }: { textClassName?: string }) => {
  const { resolvedTheme } = useTheme();

  return resolvedTheme === 'dark' ? (
    <CazhTextWhite className={textClassName} />
  ) : (
    <CazhTextColor className={textClassName} />
  );
};

export default HeaderText;
