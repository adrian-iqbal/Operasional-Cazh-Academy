import { JSX } from 'react';

import Image from 'next/image';
import { CazhLogoColor } from '@/assets/svg';

const HeaderIcon = ({ partnerLogo }: { partnerLogo?: string }): JSX.Element => {
  if (partnerLogo) {
    return (
      <Image src={partnerLogo} height={44} width={44} alt="Partner Logo" />
    );
  }

  return <CazhLogoColor className="h-10 w-10" />;
};

export default HeaderIcon;
