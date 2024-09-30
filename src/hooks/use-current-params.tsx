'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';

export function useCurrentParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentParams = useMemo(
    () => new URLSearchParams(Array.from(searchParams.entries())),
    [searchParams],
  );
  const push = useCallback(
    () => router.push(`?${currentParams}`),
    [currentParams, router],
  );
  const replace = useCallback(
    () => router.replace(`?${currentParams}`),
    [currentParams, router],
  );

  return { currentParams, push, replace };
}
