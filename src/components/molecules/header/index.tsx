'use client';
import React from 'react';

import HeaderIcon from './header-icon';
import HeaderText from './header-text';

const Header = () => {
  // const partnerName = 'Pondok Pesantren Tahfidzul Quran Al Hidayah Semarang Jawa Tengah'
  // const partnerLogo =
  //   'https://cazh-cdn.sgp1.digitaloceanspaces.com/billing/logo-partner/zhGmHTJvyVB9Wfx175m8NzGgmdAFuXAT36VsGDUn.png'
  const partnerName = '';
  const partnerLogo = '';
  return (
    <div className="flex items-center space-x-2">
      <HeaderIcon {...{ partnerLogo }} />
      <HeaderText {...{ partnerName }} />
    </div>
  );
};

export default Header;
