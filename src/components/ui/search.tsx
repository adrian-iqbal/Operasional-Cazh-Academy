'use client';

import {
  ChangeEvent,
  InputHTMLAttributes,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { Input } from './input';
import { useRouter, useSearchParams } from 'next/navigation';

export type SearchProps = {
  debounce?: number;
  handleResetValue?: () => void;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'>;

export default function Search({
  debounce = 500,
  placeholder = 'Search...',
}: SearchProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentParams = useMemo(
    () => new URLSearchParams(Array.from(searchParams.entries())),
    [searchParams],
  );

  const [searchQuery, setSearchQuery] = useState<number | string>(
    () => searchParams?.get?.('keyword') || '',
  );

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const onChange = useCallback(
    (search: string | number) => {
      if (search) {
        if (currentParams.has('page')) currentParams.delete('page');
        currentParams.set('keyword', search.toString());
      } else {
        currentParams.delete('keyword');
      }
      router.push('?' + currentParams);
    },
    [currentParams, router],
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange?.(searchQuery);
    }, debounce);

    return () => clearTimeout(timeout);
  }, [searchQuery, debounce, onChange]);

  return (
    <div className="relative flex-1">
      <SearchIcon className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground z-10" />
      <Input
        type="search"
        placeholder={placeholder || 'Search...'}
        value={searchQuery}
        onChange={handleChange}
        className="w-full rounded-lg bg-surface-raised pl-8 md:w-[280px] lg:w-[336px]"
      />
    </div>
  );
}
