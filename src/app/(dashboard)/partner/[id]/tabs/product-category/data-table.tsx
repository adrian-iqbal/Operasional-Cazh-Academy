"use client";

import { DataTable } from "@/components/templates";

import { EmptyState } from "@/components/templates";
import { PartnerProductCategoryByIdType } from "@/types/partner";
import { useCurrentParams } from "@/hooks";
import useColumns from "./columns";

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
  onClick,
}: {
  data: PartnerProductCategoryByIdType[];
  onClick: (i: PartnerProductCategoryByIdType) => void;
}) => {
  const { currentParams, replace } = useCurrentParams();
  const { columns } = useColumns(onClick);
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddProductCategory", "true");
          replace();
        },
      }}
      title="Product Category List"
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerProductCategoryTable;
