"use client";

import { DataTable } from "@/components/templates";

import columns from "./columns";
import { EmptyState } from "@/components/templates";
import { PartnerProductByIdType } from "@/types/partner";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This partner doesn't have any product data",
        description: "Please add product first",
      }}
    />
  );
};

const PartnerProductTable = ({ data }: { data: PartnerProductByIdType[] }) => {
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination"]}
      title="Product List"
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerProductTable;
