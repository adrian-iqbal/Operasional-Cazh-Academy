'use client';

import { useTheme } from 'next-themes';
import {
  CazhLogoColor,
  CazhTextColor,
  CazhTextWhite,
} from '@/components/icons/logo-brand';

const Footer = () => {
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === 'dark';

  return (
    <footer className="mx-auto mb-8 mt-8 laptop:mt-4 flex justify-center">
      <div className="p-2 rounded-md border border-border-neutral flex items-center justify-center gap-x-1">
        <CazhLogoColor className="w-8 h-8" />
        <div className="flex flex-col items-start justify-start">
          <span className="text-[11px] text-text-weak">Powered by</span>
          {isDark ? (
            <CazhTextWhite className="h-4 w-14" />
          ) : (
            <CazhTextColor className="h-4 w-14" />
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
