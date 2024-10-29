"use client";

import { DataTable } from "@/components/templates";
import { PartnerStoreType } from "@/types/partner";
import columns from "./columns";
import { EmptyState } from "@/components/templates";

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

const PartnerStoreTable = ({
  data,
  onItemClick,
}: {
  data: PartnerStoreType[];
  onItemClick: (item: PartnerStoreType) => void;
}) => {
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination"]}
      title="Store List"
      {...{ data, columns, ListEmptyComponent, onItemClick }}
    />
  );
};

export default PartnerStoreTable;
