import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { setCurrentParams } from "@/lib/helpers";
import { TableActions } from "@/types/data-table";
import {
  ColumnDef,
  getCoreRowModel,
  PaginationState,
  useReactTable,
} from "@tanstack/react-table";
import { MoreHorizontal, Pencil, Trash } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

export default function useDataTable<T>({
  data,
  actions,
  columns,
  totalData,
  actionsData,
}: {
  data: T[];
  actions?: TableActions[];
  columns: ColumnDef<T>[];
  actionsData?: { [key in TableActions]?: (id?: string) => void };
  totalData?: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isLoading, setIsLoading] = useState(true);

  const page = searchParams?.get("page") ?? "1";
  const perPage = searchParams?.get("perPage") ?? "10";

  const createQueryString = useCallback(
    (params: Record<string, string | number | null>) => {
      const newSearchParams = new URLSearchParams(searchParams?.toString());

      for (const [key, value] of Object.entries(params)) {
        if (value === null) {
          newSearchParams.delete(key);
        } else {
          newSearchParams.set(key, String(value));
        }
      }

      return newSearchParams.toString();
    },
    [searchParams]
  );

  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: Number(page) - 1,
    pageSize: Number(perPage),
  });

  const pagination = useMemo(
    () => ({
      pageIndex,
      pageSize,
    }),
    [pageIndex, pageSize]
  );

  const modifiedColumns = useMemo(() => {
    const copiedColumns = [...columns];
    if (
      actions?.includes("edit") ||
      actions?.includes("delete") ||
      actions?.includes("detail")
    ) {
      copiedColumns.push({
        header: "",
        accessorKey: "id",
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button aria-haspopup="true" size="icon" variant="ghost">
                <MoreHorizontal className="h-4 w-4" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="text-foreground">
              {actions?.includes("detail") && (
                <DropdownMenuItem
                  onClick={() =>
                    actionsData?.detail
                      ? actionsData?.detail?.(
                          (row.original as { id: string })?.id as string
                        )
                      : setCurrentParams({
                          detail: (row.original as { id: string })?.id,
                        })
                  }
                >
                  <Pencil size={16} className="mr-2" />
                  Detail
                </DropdownMenuItem>
              )}
              {actions?.includes("edit") && (
                <DropdownMenuItem
                  onClick={() =>
                    actionsData?.edit
                      ? actionsData?.edit?.(
                          (row.original as { id: string })?.id as string
                        )
                      : setCurrentParams({
                          edit: (row.original as { id: string })?.id,
                        })
                  }
                >
                  <Pencil size={16} className="mr-2" />
                  Edit
                </DropdownMenuItem>
              )}
              {actions?.includes("delete") && (
                <DropdownMenuItem
                  className="text-destructive focus:bg-destructive/5 focus:text-destructive"
                  onClick={() =>
                    window.history.pushState(
                      null,
                      "",
                      `?delete=${(row.original as { id: string })?.id}`
                    )
                  }
                >
                  <Trash size={16} className="mr-2" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      });
    }

    return copiedColumns;
  }, [actions, columns, actionsData]);

  useEffect(() => {
    setIsLoading(true);
    setPagination({
      pageIndex: Number(page) - 1,
      pageSize: Number(perPage),
    });
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, [page, perPage]);

  useEffect(() => {
    setIsLoading(true);
    router.push(
      `${pathname}?${createQueryString({
        page: pageIndex + 1,
        perPage: pageSize,
      })}`
    );

    setTimeout(() => {
      setIsLoading(false);
    }, 500);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageIndex, pageSize]);

  return {
    table: useReactTable({
      data,
      columns: modifiedColumns,
      state: { pagination, sorting: [] },
      onSortingChange: () => {},
      onPaginationChange: setPagination,
      pageCount: totalData ? Math.ceil(totalData / pageSize) : 1,
      manualFiltering: true,
      manualSorting: true,
      manualPagination: true,
      getCoreRowModel: getCoreRowModel(),
    }),
    isLoading,
    setIsLoading,
  };
}
