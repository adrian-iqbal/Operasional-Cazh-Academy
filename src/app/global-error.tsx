'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useErrorBoundary } from 'react-error-boundary';

export default function GlobalError() {
  const { resetBoundary } = useErrorBoundary();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-4">
      <h3 className="mb-4 text-2xl font-semibold">Ops, Something went wrong</h3>
      <Button onClick={resetBoundary}>Try again</Button>
      <Link href="/">
        <Button variant="outline">Back to Dashboard</Button>
      </Link>
    </div>
  );
}
