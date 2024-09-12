'use client';

import {
  ChangeEvent,
  FC,
  InputHTMLAttributes,
  useEffect,
  useState,
} from 'react';

import { MagnifyingGlass, XCircle } from '@phosphor-icons/react/dist/ssr';

export type SearchProps = {
  value: string | number;
  onChange?: (value: string | number) => void;
  debounce?: number;
  containerClassName?: string;
  handleResetValue?: () => void;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'>;

export const Search: FC<SearchProps> = ({
  value: initialValue,
  onChange,
  containerClassName,
  debounce = 500,
  className,
  placeholder = 'Search...',
}) => {
  const [searchQuery, setSearchQuery] = useState<number | string>(initialValue);
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  useEffect(() => {
    setSearchQuery(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange?.(searchQuery);
    }, debounce);

    return () => clearTimeout(timeout);
  }, [searchQuery, debounce, onChange]);

  return (
    <div
      className={`flex items-center py-2 rounded-md ring-1 ring-border/75 relative ${
        isFocused && 'shadow'
      } ${containerClassName}`}
    >
      <MagnifyingGlass className="h-5 w-5 ml-4 text-gray-300" />
      <input
        type="text"
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        value={searchQuery}
        onChange={handleChange}
        className={`rounded-l-lg py-1 pl-4 pr-10 w-full bg-transparent ${className}`}
      />
      {searchQuery && (
        <button
          className="text-icon hover:text-icon-hover absolute right-2"
          onClick={() => {
            setSearchQuery('');
            onChange?.('');
          }}
        >
          <XCircle />
        </button>
      )}
    </div>
  );
};
