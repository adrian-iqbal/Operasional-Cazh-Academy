import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="w-full min-h-[86vh] flex flex-col flex-1 items-center justify-center gap-y-3">
      <h1 className="text-3xl laptop:text-4xl font-extrabold">404</h1>
      <h3 className="text-xl font-bold">Page not found</h3>
      <div>
        <p className="text-center text-muted-foreground">
          Sorry, the page you requested could not be found.
        </p>
        <p className="text-center text-muted-foreground">
          Please go back to homepage
        </p>
      </div>
      <Link className="mt-6" href="/">
        <Button variant="outline">Back to Homepage</Button>
      </Link>
    </section>
  );
}
