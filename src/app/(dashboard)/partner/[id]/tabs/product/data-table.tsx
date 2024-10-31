"use client";

import { DataTable } from "@/components/templates";

import { EmptyState } from "@/components/templates";
import { PartnerProductByIdType } from "@/types/partner";
import { useCurrentParams } from "@/hooks";
import useColumns from "./columns";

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

const PartnerProductTable = ({
  data,
  partnerId,
}: {
  data: PartnerProductByIdType[];
  partnerId: string;
}) => {
  const { currentParams, replace } = useCurrentParams();
  const { columns } = useColumns(partnerId);
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddProduct", "true");
          replace();
        },
      }}
      title="Product List"
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerProductTable;
