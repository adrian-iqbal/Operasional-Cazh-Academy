'use client';

import {
  TableBody as TableBodyComponent,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { flexRender, Table } from '@tanstack/react-table';

export default function TableBody<T>({ table }: { table: Table<T> }) {
  return (
    <TableBodyComponent>
      {table.getRowModel().rows.map((row) => {
        return (
          <TableRow key={row.id}>
            {row?.getVisibleCells?.()?.map?.((cell) => {
              const renderedCell = flexRender(
                cell.column.columnDef.cell,
                cell.getContext(),
              );
              const cellValue = renderedCell || '-';
              return (
                <TableCell
                  className="text-sm font-normal py-2.5 px-4 max-h-16 border border-border/50 first:border-l-0 last:border-r-0 tabular-nums"
                  key={cell.id}
                >
                  {cellValue}
                </TableCell>
              );
            })}
          </TableRow>
        );
      })}
    </TableBodyComponent>
  );
}
