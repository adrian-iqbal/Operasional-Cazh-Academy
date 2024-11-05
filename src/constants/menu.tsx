import { MenuItemProps } from "@/types/menu";
import {
  SquaresFour,
  Buildings,
  Cards,
  ShoppingCartSimple,
  MoneyWavy,
  UserCircleGear,
  GearSix,
  UserCircle,
  UserSound,
  UserSwitch,
  ClockCounterClockwise,
  Key,
  DeviceMobileCamera,
  IdentificationCard,
  CreditCard,
  BellRinging,
} from "@phosphor-icons/react/dist/ssr";

const menu: MenuItemProps[] = [
  { label: "Dashboard", href: "/", Icon: SquaresFour },
  { label: "Partner", href: "/partner", Icon: Buildings },
  { label: "Card", href: "/card", Icon: Cards },
  { label: "Order", href: "/order", Icon: ShoppingCartSimple },
  { label: "Package", href: "/package", Icon: MoneyWavy },
  {
    label: "User Management",
    href: "/user-management",
    Icon: UserCircleGear,
    subMenus: [
      { label: "Sales", href: "/user-management/sales", Icon: UserSound },
      { label: "User", href: "/user-management/user", Icon: UserCircle },
      { label: "Client", href: "/user-management/client", Icon: UserSwitch },
    ],
  },
  {
    label: "Setting",
    href: "/setting",
    Icon: GearSix,
    subMenus: [
      {
        label: "Global Setting",
        href: "/setting",
        Icon: GearSix,
      },
      {
        label: "Payment Setting",
        href: "/setting/payment-setting",
        Icon: CreditCard,
        menus: [
          {
            label: "Transaction",
            href: "/setting/payment-setting/transaction",
          },
          { label: "Vendor", href: "/setting/payment-setting/vendor" },
          {
            label: "Payment Method",
            href: "/setting/payment-setting/payment-method",
          },
        ],
      },
      {
        label: "Partner Setting",
        href: "/setting/partner-setting",
        Icon: UserCircleGear,
        menus: [
          {
            label: "Vendor",
            href: "/setting/partner-setting/vendor",
          },
          {
            label: "Transaction",
            href: "/setting/partner-setting/transaction",
          },
        ],
      },
      {
        label: "Services",
        href: "/setting/services",
        Icon: BellRinging,
        menus: [
          {
            label: "Email Notification",
            href: "/setting/services/email-notification",
          },
          {
            label: "Push Notification",
            href: "/setting/services/push-notification",
          },
        ],
      },
    ],
  },
  {
    label: "Log",
    href: "/log",
    Icon: ClockCounterClockwise,
    subMenus: [
      { label: "OTP", href: "/log/otp", Icon: Key },
      { label: "PIN", href: "/log/pin", Icon: DeviceMobileCamera },
      { label: "Card PIN", href: "/log/card-pin", Icon: IdentificationCard },
    ],
  },
];

export default menu;
