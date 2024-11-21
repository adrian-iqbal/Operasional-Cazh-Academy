"use client";

import { JSX } from "react";
import {
  TableHead,
  TableHeader as TableHeaderComponent,
  TableRow,
} from "@/components/ui/table";
import { flexRender, Table } from "@tanstack/react-table";

export default function TableHeader<T>({
  table,
}: {
  table: Table<T>;
}): JSX.Element {
  return (
    <TableHeaderComponent>
      {table?.getHeaderGroups?.()?.map?.((headerGroup) => (
        <TableRow
          className="bg-surface-raised hover:bg-surface-raised"
          key={headerGroup.id}
        >
          {headerGroup?.headers?.map?.((header) => {
            return (
              <TableHead
                className={`
                                      px-3 py-3 text-left text-xs font-light truncate text-text-weak 
                                      border border-border/50 first:border-l-0 last:border-r-0 
                                      ${
                                        (
                                          header.column.columnDef.meta as {
                                            maxWidth: number;
                                          }
                                        )?.maxWidth
                                          ? `max-w-[${
                                              (
                                                header.column.columnDef
                                                  .meta as { maxWidth: number }
                                              )?.maxWidth
                                            }]`
                                          : "max-w-[200px]"
                                      } 
                                      flex-1 
                                      min-w-0
                                    `}
                key={header.id}
                colSpan={header.colSpan}
              >
                {header.isPlaceholder
                  ? null
                  : flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeaderComponent>
  );
}
