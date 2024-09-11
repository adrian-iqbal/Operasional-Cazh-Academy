/* eslint-disable react/jsx-no-useless-fragment */
import { JSX } from 'react';

import { TableRowProps } from '../data-table';
import TableRowCell from './table-row-cell';

export default function TableRow<T>({
  data,
  columns,
  onItemClick,
  isSticky,
}: TableRowProps<T>): JSX.Element {
  return (
    <>
      {data?.map?.((item, itemIndex) => (
        <tr
          key={itemIndex}
          onClick={() => onItemClick?.(item)}
          className={`border-b border-dashed last:border-none border-b-border hover:bg-nav-hover/50 transition-all duration-200 ${
            onItemClick ? 'cursor-pointer' : ''
          }`}
        >
          {columns?.map((column, columnIndex) => (
            <TableRowCell key={columnIndex} {...{ item, column, isSticky }} />
          ))}
        </tr>
      ))}
    </>
  );
}
