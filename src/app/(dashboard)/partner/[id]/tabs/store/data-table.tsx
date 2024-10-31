"use client";

import { DataTable } from "@/components/templates";
import { PartnerStoreType } from "@/types/partner";
import { EmptyState } from "@/components/templates";
import { useCurrentParams } from "@/hooks";
import useColumns from "./columns";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This partner doesn't have any store data",
        description: "Please add store data first",
      }}
    />
  );
};

const PartnerStoreTable = ({ data }: { data: PartnerStoreType[] }) => {
  const { currentParams, replace } = useCurrentParams();
  const { columns } = useColumns();
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddStore", "true");
          replace();
        },
      }}
      title="Store List"
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerStoreTable;
