'use client';

import { PropsWithChildren } from 'react';

import useCurrentParams from '@/hooks/use-current-params';
import { usePathname } from 'next/navigation';
import { Search } from '@/components/ui/search';
import Breadcrumbs from '../ui/breadcrumbs';

export type SectionHeaderType = {
  title: string;
  withSearch?: boolean;
  initialSearchValue?: string | undefined;
};

export default function SectionHeader({
  title,
  withSearch = true,
  initialSearchValue,
  children,
}: SectionHeaderType & PropsWithChildren) {
  const pathName = usePathname();
  const { currentParams, push } = useCurrentParams();

  const handleChange = (keyword: string | number) => {
    if (keyword) {
      currentParams.set('keyword', keyword.toString());
    } else {
      currentParams.delete('keyword');
    }
    push();
  };

  return (
    <>
      <Breadcrumbs route={[{ link: pathName, label: title }]} />
      <div className="flex flex-col tablet:flex-row items-start gap-y-2 tablet:gap-y-0 tablet:items-center justify-between">
        <div className="flex w-full items-center gap-x-4 py-2 justify-between tablet:justify-start">
          {title && <h3 className="text-2xl font-semibold">{title}</h3>}
          {withSearch && (
            <Search
              value={initialSearchValue ?? ''}
              onChange={handleChange}
              debounce={1000}
            />
          )}
        </div>
        {children}
      </div>
    </>
  );
}
