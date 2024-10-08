"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { useRouter } from "next/navigation";
import { PackageType, PackageResponseType } from "@/types/package";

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
  const router = useRouter();

  if (!data) return null;

  const packageData = data?.data;

  return (
    <DataTable<PackageType>
      data={packageData}
      actions={["export", "search", "pagination", "detail"]}
      actionsData={{ detail: (id) => router.push("/package/" + id) }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default PackageTable;
