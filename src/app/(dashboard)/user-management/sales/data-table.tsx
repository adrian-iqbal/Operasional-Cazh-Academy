"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { useCurrentParams } from "@/hooks";
import { UserResponseType, UserType } from "@/types/auth";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any sales data"
      description="Please add sales data first"
    />
  );
};

const SalesTable = ({
  data,
  permissions,
}: {
  data: UserResponseType | undefined;
  permissions: string[];
}) => {
  const { columns } = useColumns(permissions);
  const { currentParams, replace } = useCurrentParams();

  if (!data) return null;

  const salesData = data?.data;

  return (
    <DataTable<UserType>
      data={salesData}
      actions={["search", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddSales", "true");
          replace();
        },
      }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default SalesTable;
