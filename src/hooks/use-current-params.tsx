import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

export default function useCurrentParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentParams = new URLSearchParams(Array.from(searchParams.entries()));
  const push = useCallback(
    () => router.push(`?${currentParams}`),
    [currentParams],
  );
  const replace = useCallback(
    () => router.replace(`?${currentParams}`),
    [currentParams],
  );

  return { currentParams, push, replace };
}
