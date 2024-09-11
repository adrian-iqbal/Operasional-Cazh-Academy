'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
      <h3>{error.message}</h3>
      <Button onClick={reset}>Try again</Button>
      <Button variant="outline" onClick={() => router.push('/')}>
        Back to Dashboard
      </Button>
    </div>
  );
}
