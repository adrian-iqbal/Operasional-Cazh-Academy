import { List } from '@phosphor-icons/react/dist/ssr';
import menu from '@/constants/menu';
import Link from 'next/link';
import Header from '../molecules/header';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { MenuItem, ProfileDropdownMenu } from '../molecules';

export default function Navbar({ title }: { title?: string }) {
  return (
    <header className="h-16 laptop:px-8 px-6 w-full flex items-center justify-between border-b border-b-border laptop:hidden bg-nav-surface z-10">
      <h3 className="laptop:text-xl text-lg font-semibold">{title}</h3>
      <Sheet>
        <div className="flex items-center">
          <SheetTrigger asChild>
            <List size={24} weight="regular" />
          </SheetTrigger>
        </div>
        <SheetContent side="left" className="flex flex-col">
          <nav className="grid gap-2 text-lg font-medium">
            <Link className="mb-6" href="/">
              <Header iconClassName="w-7 h-7" textClassName="w-16 h-4" />
            </Link>

            {menu.map((data, index) => (
              <MenuItem key={index} {...data} isNavbar />
            ))}
          </nav>
          <div className="mt-auto">
            <ProfileDropdownMenu />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
