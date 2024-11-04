"use client";

import TableBody from "./table-body";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import TableHeader from "./table-header";
import { Table as TableComponent } from "@/components/ui/table";
import useDataTable from "./use-data-table";
import { DataTableProps } from "@/types/data-table";
import FooterActions from "./footer-actions";
import HeaderActions from "./header-actions";
import { Spinner } from "@/components/ui/spinner";

export default function Table<T>({
  data,
  columns,
  totalData,
  ListEmptyComponent,
  actions,
  actionsData,
  addLabel,
  filterData,
  isExportLoading,
  isLoadingFilterData,
  searchPlaceholder,
  title,
}: DataTableProps<T>) {
  const { table, isLoading, setIsLoading } = useDataTable({
    actionsData,
    data,
    actions,
    columns,
    totalData,
  });

  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="p-4 rounded-t-lg border-t border-x border-border/50">
        <HeaderActions
          {...{
            actions,
            actionsData,
            addLabel,
            columns,
            data,
            filterData,
            isExportLoading,
            isLoadingFilterData,
            searchPlaceholder,
            totalData,
            ListEmptyComponent,
            title,
            setIsLoading,
          }}
        />
      </CardHeader>
      <CardContent className="p-0 border-x border-border/50">
        <TableComponent>
          <TableHeader {...{ table }} />
          {data.length > 0 && !isLoading && <TableBody {...{ table }} />}
        </TableComponent>

        {isLoading && (
          <div className="w-full h-[400px] flex justify-center items-center">
            <Spinner />
          </div>
        )}

        {data.length === 0 && ListEmptyComponent && (
          <div className="flex w-full items-center justify-center">
            <ListEmptyComponent />
          </div>
        )}
      </CardContent>

      {actions?.includes?.("pagination") && (
        <CardFooter className="px-4 py-3 rounded-b-lg border-b border-x border-border/50">
          <FooterActions {...{ table, totalData }} dataCount={data?.length} />
        </CardFooter>
      )}
    </Card>
  );
}
