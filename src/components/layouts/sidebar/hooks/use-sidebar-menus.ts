import {
  CartFillIcon,
  CartIcon,
  CCFillIcon,
  CcIcon,
  HomeFillIcon,
  HomeLineIcon,
  LayoutGridFillIcon,
  LayoutGridIcon,
  PackageIcon,
  SettingsIcon,
  UserFillIcon,
  UserIcon,
  UserManagementIcon,
} from '@/components/icons/cazh-icon';
import { SVGProps } from 'react';

interface SubMenuType {
  link: string;
  title: string;
  ActiveIcon?: (props: SVGProps<SVGSVGElement>) => JSX.Element;
}

interface NavMenuType {
  link: string;
  title?: string;
  Icon: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  ActiveIcon?: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  subMenus?: SubMenuType[];
}

interface AppMenuType {
  title: string;
  icon?: (props: SVGProps<SVGSVGElement>) => JSX.Element;
  menus: NavMenuType[];
}

const useGetSidebarMenus = () => {
  const operationalMenu: NavMenuType[] = [
    {
      link: '/',
      title: 'Dashboard',
      Icon: HomeLineIcon,
      ActiveIcon: HomeFillIcon,
    },
    {
      link: '/partner',
      title: 'Partners',
      Icon: LayoutGridIcon,
      ActiveIcon: LayoutGridFillIcon,
    },
    {
      link: '/card',
      title: 'Card',
      Icon: CcIcon,
      ActiveIcon: CCFillIcon,
    },
    {
      link: '/order',
      title: 'Orders',
      Icon: CartIcon,
      ActiveIcon: CartFillIcon,
    },
    {
      link: '/package',
      title: 'Package',
      Icon: PackageIcon,
      ActiveIcon: PackageIcon,
    },
    {
      link: '/user',
      title: 'User Management',
      Icon: UserManagementIcon,
      ActiveIcon: UserManagementIcon,
    },
    {
      link: '/payment',
      title: 'Payments',
      Icon: CcIcon,
      ActiveIcon: CCFillIcon,
    },
    {
      link: '/referral',
      title: 'Referrals',
      Icon: UserIcon,
      ActiveIcon: UserFillIcon,
    },
    {
      link: '/settings',
      title: 'Settings',
      Icon: SettingsIcon,
      ActiveIcon: SettingsIcon,
      subMenus: [
        {
          link: '/settings/provider',
          title: 'Provider',
        },
        {
          link: '/settings/payment-fee',
          title: 'Payment Fee',
        },
      ],
    },
  ];

  const appMenus: AppMenuType[] = [
    {
      title: 'Operational',
      icon: HomeLineIcon,
      menus: operationalMenu,
    },
  ];

  return appMenus;
};

export default useGetSidebarMenus;
export type { SubMenuType, NavMenuType };
