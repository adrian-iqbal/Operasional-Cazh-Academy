import { Icon } from '@phosphor-icons/react/dist/lib/types';

export type MenuItemType = {
  label: string;
  Icon: Icon;
  href: string;
  onClick?: () => void;
  tabMenu?: boolean;
  menus?: { label: string; href: string }[];
};
export type MenuItemProps = MenuItemType & {
  subMenus?: MenuItemType[];
};
