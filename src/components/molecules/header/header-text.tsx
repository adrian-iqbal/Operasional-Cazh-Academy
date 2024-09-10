import { CazhTextColor, CazhTextWhite } from '@/assets/svg';
import { useTheme } from 'next-themes';

const HeaderText = ({ partnerName }: { partnerName?: string }) => {
  const { resolvedTheme } = useTheme();

  if (partnerName) {
    return (
      <h2 className="text-lg text-left leading-tight font-medium ml-1 line-clamp-2">
        {partnerName}
      </h2>
    );
  }

  return resolvedTheme === 'dark' ? <CazhTextWhite /> : <CazhTextColor />;
};

export default HeaderText;
