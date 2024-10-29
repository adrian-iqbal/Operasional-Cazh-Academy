"use client";

import { DataTable } from "@/components/templates";

import columns from "./columns";
import { EmptyState } from "@/components/templates";
import { PartnerProductCategoryByIdType } from "@/types/partner";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This partner doesn't not have any product category data",
        description: "Please add product category first",
      }}
    />
  );
};

const PartnerProductCategoryTable = ({
  data,
  onItemClick,
}: {
  data: PartnerProductCategoryByIdType[];
  onItemClick: (item: PartnerProductCategoryByIdType) => void;
}) => {
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination"]}
      title="Product Category List"
      {...{ data, columns, ListEmptyComponent, onItemClick }}
    />
  );
};

export default PartnerProductCategoryTable;
