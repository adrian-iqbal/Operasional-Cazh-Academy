import { JSX } from 'react';

import { formatDateSeparator } from '@/lib/helpers/format-date-separator';
import get from 'lodash.get';

import { TableRowCellProps } from '../data-table';

export default function TableRowCell<T>({
  item,
  column,
  isSticky,
}: TableRowCellProps<T>): JSX.Element {
  const value = get(item, column?.accessorKey as string);
  const isDate = column?.isDate;
  const isDateTime = column?.isDateTime;

  const TableCell = () => {
    if (column?.cell) {
      return column?.cell(item);
    } else if (value) {
      return isDate || isDateTime
        ? formatDateSeparator({
            param: new Date(value),
            separator: '/',
            withTime: isDateTime,
          })
        : value;
    } else {
      return '-';
    }
  };

  return (
    <td
      className={`min-h-16 text-sm font-normal py-2.5 px-4 ${
        isSticky
          ? 'first:sticky first:left-0 last:sticky last:right-0 bg-background'
          : ''
      }`}
    >
      <TableCell />
    </td>
  );
}
