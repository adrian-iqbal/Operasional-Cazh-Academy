'use client';

import { useState } from 'react';

import useCurrentParams from '@/hooks/use-current-params';

import {
  DotsHorizontal,
  DoubleChevronLeftIcon,
  DoubleChevronRightIcon,
} from '@/components/icons/cazh-icon';

type PropsType = {
  pageNumber: number | string;
  index: number;
  totalPageCount: number;
};

const PaginationItem = ({ index, pageNumber, totalPageCount }: PropsType) => {
  const [isPaginationHovered, setIsPaginationHovered] =
    useState<boolean>(false);
  const { currentParams, push } = useCurrentParams();

  const currentPageNumber = Number(currentParams.get('page'));

  const Item = ({
    pageNumber,
    index,
  }: {
    pageNumber: number | string;
    index: number;
  }) => {
    if (typeof pageNumber === 'number') {
      return <span>{pageNumber}</span>;
    }
    if (isPaginationHovered && index === 0) {
      return (
        <DoubleChevronLeftIcon className="w-4 h-4 text-icon hover:text-accent" />
      );
    }
    if (isPaginationHovered && index !== 0) {
      return (
        <DoubleChevronRightIcon className="w-4 h-4 text-icon hover:text-accent" />
      );
    }

    return <DotsHorizontal className="w-4 h-4 text-icon hover:text-accent" />;
  };

  const handlePaginationClick = (page: number | string, index: number) => {
    if (typeof page !== 'number') {
      if (page === '...' && index === 0) {
        currentParams.set(
          'page',
          Math.max(currentPageNumber - 5, 1).toString(),
        );
      } else if (page === '...' && index !== 0) {
        currentParams.set(
          'page',
          Math.min(currentPageNumber + 5, totalPageCount).toString(),
        );
      }
    } else {
      currentParams.set('page', Math.max(1, page).toString());
    }
    push();
  };

  return (
    <li>
      <button
        onMouseEnter={() => setIsPaginationHovered(true)}
        onMouseLeave={() => setIsPaginationHovered(false)}
        className={`${
          pageNumber === '...'
            ? 'w-10 h-10 flex items-center justify-center'
            : 'pagination-button bg-button hover:bg-button-hover'
        } ${
          currentPageNumber === pageNumber
            ? 'border-accent text-accent'
            : 'border-border hover:border-border-hover'
        }`}
        onClick={() => handlePaginationClick(pageNumber, index)}
      >
        <Item {...{ pageNumber, index }} />
      </button>
    </li>
  );
};

export default PaginationItem;
