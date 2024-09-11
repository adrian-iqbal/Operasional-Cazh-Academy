import { JSX } from 'react';

import useCurrentParams from '@/hooks/use-current-params';

import {
  ArrowUpIcon,
  ChevronSelectorVerticalIcon,
} from '@/components/icons/cazh-icon';
import { ColumnType, TableHeaderProps } from '../data-table';

export default function TableHeader<T>({
  columns,
  isEnableSorting: isEnableGlobalSorting,
  isSticky,
}: TableHeaderProps<T>): JSX.Element {
  const { currentParams, push } = useCurrentParams();

  const getSortingKey = (column: ColumnType<T>) => {
    return column.sortKey ? column.sortKey : (column.accessorKey as string);
  };

  const handleAddSortByColumn = (column: ColumnType<T>) => {
    const { isEnableSorting = isEnableGlobalSorting } = column;
    const key = getSortingKey(column);

    if (isEnableSorting) {
      if (!currentParams.has('sortBy')) {
        currentParams.set('sortBy', key);
        currentParams.set('sortOrder', 'asc');
      } else if (currentParams.get('sortBy') === key) {
        if (currentParams.get('sortOrder') === 'asc') {
          currentParams.set('sortBy', key);
          currentParams.set('sortOrder', 'desc');
        } else {
          currentParams.delete('sortBy');
          currentParams.delete('sortOrder');
        }
      }
      push();
    }
  };

  const SortingIndicator = (column: ColumnType<T>) => {
    const { isEnableSorting = isEnableGlobalSorting } = column;

    if (isEnableSorting) {
      if (currentParams.get('sortBy') === getSortingKey(column)) {
        const isAsc = currentParams.get('sortOrder') === 'asc';
        return (
          <ArrowUpIcon
            className={`w-4 h-4 text-icon group-hover:text-icon-hover ${
              isAsc ? 'rotate-180' : 'rotate-0'
            }`}
          />
        );
      }
      return (
        <ChevronSelectorVerticalIcon className="w-4 h-4 text-icon group-hover:text-icon-hover" />
      );
    }
    return <div />;
  };

  return (
    <tr>
      {columns.map((column, columnIndex) => (
        <th
          key={columnIndex}
          style={{ width: column.width }}
          onClick={() => handleAddSortByColumn(column)}
          className={`bg-header px-4 py-3 first:rounded-tl-md last:rounded-tr-md text-left text-xs font-light truncate text-text-weak ${
            isSticky ? 'first:sticky first:left-0 last:sticky last:right-0' : ''
          }`}
        >
          <div className="flex items-center gap-x-2">
            {column.header}
            {isEnableGlobalSorting && (
              <button className="p-1.5 rounded-full hover:bg-status-weak-neutral group">
                <SortingIndicator {...column} />
              </button>
            )}
          </div>
        </th>
      ))}
    </tr>
  );
}
