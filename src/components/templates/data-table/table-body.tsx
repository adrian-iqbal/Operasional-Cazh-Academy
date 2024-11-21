"use client";

import {
  TableBody as TableBodyComponent,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { flexRender, Table } from "@tanstack/react-table";

export default function TableBody<T>({ table }: { table: Table<T> }) {
  return (
    <TableBodyComponent>
      {table.getRowModel().rows.map((row) => {
        return (
          <TableRow key={row.id}>
            {row?.getVisibleCells?.()?.map?.((cell) => {
              const renderedCell = flexRender(
                cell.column.columnDef.cell,
                cell.getContext()
              );
              const cellValue = renderedCell || "-";
              return (
                <TableCell
                  className={`
                                        px-3 py-3 text-left text-xs truncate border border-border/50 
                                        first:border-l-0 last:border-r-0 
                                        ${
                                          (
                                            cell.column.columnDef.meta as {
                                              maxWidth: number;
                                            }
                                          )?.maxWidth
                                            ? `max-w-[${
                                                (
                                                  cell.column.columnDef
                                                    .meta as {
                                                    maxWidth: number;
                                                  }
                                                ).maxWidth
                                              }]`
                                            : "max-w-[180px]"
                                        } 
                                        flex-1
                                        min-w-0
                                    `}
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
