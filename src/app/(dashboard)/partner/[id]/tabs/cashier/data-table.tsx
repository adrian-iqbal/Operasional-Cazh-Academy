"use client";

import { DataTable } from "@/components/templates";

import useTableColumns from "./columns";
import { EmptyState } from "@/components/templates";
import { PartnerCashierByIdType } from "@/types/partner";
import { useCurrentParams } from "@/hooks";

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
  const { currentParams, replace } = useCurrentParams();
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddCashier", "true");
          replace();
        },
      }}
      title="Cashier List"
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerCashierTable;
