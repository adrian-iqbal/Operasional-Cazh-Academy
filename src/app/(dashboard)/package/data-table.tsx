"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { PackageType, PackageResponseType } from "@/types/package";
import { useCurrentParams } from "@/hooks";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any package data"
      description="Please add package data first"
    />
  );
};

const PackageTable = ({ data }: { data: PackageResponseType | undefined }) => {
  const { columns } = useColumns();
  const { currentParams, replace } = useCurrentParams();

  if (!data) return null;

  const packageData = data?.data;

  return (
    <DataTable<PackageType>
      data={packageData}
      actions={["export", "search", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddPackage", "true");
          replace();
        },
      }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default PackageTable;
