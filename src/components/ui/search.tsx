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
                                 debounce = 250,
                                 placeholder = 'Search...',
                               }: SearchProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Keep current query parameters
  const currentParams = useMemo(
      () => new URLSearchParams(Array.from(searchParams.entries())),
      [searchParams],
  );

  const [searchQuery, setSearchQuery] = useState<string>(
      () => searchParams?.get('keyword') || '',
  );

  // Handle change event for the input field
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value); // Update the search query state
  };

  const handleSubmit = useCallback(
      (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Prevent page refresh
        const query = searchQuery.trim();
        if (query) {
          if (currentParams.has('page')) currentParams.delete('page');
          currentParams.set('keyword', query);
          router.push('?' + currentParams.toString());
          console.log('Search submitted:', query);
        } else {
          console.log('Search query is empty.');
        }
      },
      [searchQuery, currentParams, router],
  );

  const onChange = useCallback(
      (search: string) => {
        if (search.trim()) {
          if (currentParams.has('page')) currentParams.delete('page');
          currentParams.set('keyword', search);
        } else {
          currentParams.delete('keyword');
        }
        router.push('?' + currentParams.toString());
      },
      [currentParams, router],
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(searchQuery);
    }, debounce);

    return () => clearTimeout(timeout); // Clear timeout on unmount or re-render
  }, [searchQuery, debounce, onChange]);

  return (
      <form
          onSubmit={handleSubmit}
          className="relative flex-1"
      >
        <SearchIcon className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground z-10" />
        <Input
            type="search"
            placeholder={placeholder}
            value={searchQuery}
            onChange={handleChange}
            className="w-full rounded-lg bg-surface-raised pl-8 md:w-[280px] lg:w-[336px]"
        />
      </form>
  );
}
