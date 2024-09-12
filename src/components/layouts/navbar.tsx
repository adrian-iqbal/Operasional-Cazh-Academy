import { List } from '@phosphor-icons/react/dist/ssr';
import { Button } from '../ui/button';
import MenuItem from '../molecules/menu-item';
import menu from '@/constants/menu';
import Link from 'next/link';
import Header from '../molecules/header';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

export default function Navbar({ title }: { title?: string }) {
  return (
    <header className="h-16 laptop:px-8 px-6 w-full flex items-center justify-between border-b border-b-muted laptop:hidden laptop:sticky top-0 inset-x-0 bg-nav-surface z-10">
      <h3 className="laptop:text-xl text-lg font-semibold">{title}</h3>
      <Sheet>
        <SheetTrigger asChild>
          <div className="flex items-center gap-x-3 lg:hidden">
            <Button
              variant="outline"
              size="icon"
              className="shrink-0 lg:hidden"
            >
              <Button size="icon" variant="outline">
                <List size={24} weight="regular" />
              </Button>
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </div>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col">
          <nav className="grid gap-2 text-lg font-medium">
            <Link className="mb-6" href="/">
              <Header iconClassName="w-7 h-7" textClassName="w-16 h-4" />
            </Link>

            {menu.map((data, index) => (
              <MenuItem key={index} {...data} isNavbar />
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
