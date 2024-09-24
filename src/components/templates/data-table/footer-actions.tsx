import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TableActions } from '@/types/data-table';
import { Table } from '@tanstack/react-table';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';

export default function FooterActions<T>({
  table,
  dataCount,
  totalData,
}: {
  table: Table<T>;
  dataCount: number;
  totalData?: number;
}) {
  const searchParams = useSearchParams();
  const page = searchParams?.get('page') ?? '1';
  const perPage = searchParams?.get('perPage') ?? '10';

  const numberShowStart = useMemo(
    () =>
      dataCount && dataCount > 0
        ? Number(page) * Number(perPage) - (Number(perPage) - 1)
        : 0,
    [page, perPage],
  );

  const numberShowEnd = useMemo(
    () => Math.min(Number(page) * Number(perPage), totalData || 0),
    [page, totalData, perPage],
  );

  return (
    <div className="flex flex-col-reverse tablet:flex-row gap-2.5 w-full items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-sm font-normal text-text-weak">Show</span>
        <Select
          value={table.getState().pagination.pageSize.toString()}
          onValueChange={(e) => {
            table.setPageSize(Number(e));
          }}
        >
          <SelectTrigger className="h-8 w-16">
            <SelectValue placeholder={table.getState().pagination.pageSize} />
          </SelectTrigger>
          <SelectContent side="top">
            {[10, 20, 50, 75, 100].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-sm font-normal text-text-weak">per page</span>
      </div>
      <div className="flex items-center gap-2 my-2">
        <span className="text-sm font-medium text-text-weak mr-2">
          {numberShowStart} - {numberShowEnd} of {totalData}
        </span>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => table.setPageIndex(0)}
          disabled={!table.getCanPreviousPage()}
        >
          <span className="sr-only">Go to previous page</span>
          <ChevronsLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <span className="sr-only">Go to previous page</span>
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <input
          type="number"
          inputMode="numeric"
          className="h-8 w-14 text-sm focus-visible:outline-none border rounded-md text-center border-border bg-surface-lowered/50"
          value={table.getState().pagination.pageIndex + 1}
          onChange={(e) => {
            const page = e.target.value ? Number(e.target.value) - 1 : 0;
            table.setPageIndex(page);
          }}
        />

        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          <span className="sr-only">Go to next page</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          className="h-8 w-8 p-0"
          onClick={() => table.setPageIndex(table.getPageCount() - 1)}
          disabled={!table.getCanNextPage()}
        >
          <span className="sr-only">Go to next page</span>
          <ChevronsRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
