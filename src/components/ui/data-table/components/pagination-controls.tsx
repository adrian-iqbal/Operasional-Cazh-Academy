'use client';

import { useEffect, useState } from 'react';

import useCurrentParams from '@/hooks/use-current-params';
import { useBreakpoint } from '@/hooks/tailwind-breakpoint/index';

import {
  ArrowChevronLeftIcon,
  ArrowChevronRightIcon,
} from '@/components/icons/cazh-icon';
import PaginationItem from './pagination-item';

type PaginationType = {
  totalPageCount: number;
};

const PaginationControls = ({ totalPageCount }: PaginationType) => {
  const [pageNumbers, setPageNumbers] = useState<(number | string)[]>([]);
  const isTablet = useBreakpoint('tablet');
  const { currentParams, push } = useCurrentParams();
  const currentPageNumber = Number(currentParams.get('page'));
  const perPageParams = currentParams.get('perPage') ?? '10';
  const hasPreviousPage = currentPageNumber > 1;
  const hasNextPage = currentPageNumber < totalPageCount;

  const numberToShow = isTablet ? 2 : 1;
  const startNumber = Math.max(2, currentPageNumber - numberToShow);
  const endNumber = Math.min(
    totalPageCount - 1,
    currentPageNumber + numberToShow,
  );

  useEffect(() => {
    const numbers: (number | string)[] = [];
    if (startNumber > 2) numbers.push('...');
    for (let i = startNumber; i <= endNumber; i++) numbers.push(i);
    if (endNumber < totalPageCount - 1) numbers.push('...');

    setPageNumbers(numbers);
  }, [totalPageCount, isTablet, currentPageNumber]);

  const handleNavigatePageNumber = (page: number) => {
    currentParams.set('page', page.toString());
    currentParams.set('perPage', perPageParams);

    push();
  };

  return (
    <div className="flex tablet:flex-col items-center tablet:items-start">
      <ul className="flex flex-1 items-center justify-between">
        <li>
          <button
            className="pagination-button bg-button hover:bg-button-hover hover:border-border-hover border-border"
            onClick={() => handleNavigatePageNumber(currentPageNumber - 1)}
            disabled={!hasPreviousPage}
          >
            <ArrowChevronLeftIcon className="w-4 h-4" />
          </button>
        </li>
        <ul className="flex items-center gap-1.5 tablet:gap-2.5 mx-2.5 tablet:mx-5">
          {totalPageCount !== 1 && (
            <li>
              <button
                className={`pagination-button bg-button hover:bg-button-hover ${
                  currentPageNumber === 1
                    ? 'border-accent text-accent'
                    : 'border-border hover:border-border-hover'
                }`}
                onClick={() => handleNavigatePageNumber(1)}
              >
                1
              </button>
            </li>
          )}
          {pageNumbers.map((pageNumber, index) => (
            <PaginationItem
              key={index}
              {...{ index, pageNumber, totalPageCount }}
            />
          ))}
          <li>
            <button
              className={`pagination-button bg-button hover:bg-button-hover ${
                currentPageNumber === totalPageCount
                  ? 'border-accent text-accent'
                  : 'border-border hover:border-border-hover'
              }`}
              onClick={() => handleNavigatePageNumber(totalPageCount)}
            >
              {totalPageCount}
            </button>
          </li>
        </ul>
        <li>
          <button
            className="pagination-button bg-button hover:bg-button-hover hover:border-border-hover border-border"
            onClick={() => handleNavigatePageNumber(currentPageNumber + 1)}
            disabled={!hasNextPage}
          >
            <ArrowChevronRightIcon className="w-4 h-4" />
          </button>
        </li>
      </ul>

      {/* <div className="flex items-center gap-1">
        <span>Page</span>
        <strong>{pageIndex + 1}</strong>
        <span>of</span>
        <strong>{pageCount}</strong>
      </div> */}
    </div>
  );
};

export default PaginationControls;
