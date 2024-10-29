"use client";

import { DataTable } from "@/components/templates";

import useTableColumns from "./columns";
import { EmptyState } from "@/components/templates";
import { PartnerCashierByIdType } from "@/types/partner";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This partner doesn't have any cashier data",
        description: "Please add cashier data first",
      }}
    />
  );
};

const PartnerCashierTable = ({ data }: { data: PartnerCashierByIdType[] }) => {
  const columns = useTableColumns();
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination"]}
      title="Cashier List"
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerCashierTable;
