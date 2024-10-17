"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { VendorResponseType, VendorType } from "@/types/payment-setting";
import { useCurrentParams } from "@/hooks";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any vendor data"
      description="Please add vendor data first"
    />
  );
};

const VendorTable = ({ data }: { data: VendorResponseType | undefined }) => {
  const { columns } = useColumns();
  const { currentParams, replace } = useCurrentParams();
  if (!data) return null;

  const vendorData = data.data;

  return (
    <DataTable<VendorType>
      {...{
        data: vendorData,
        columns,
        ListEmptyComponent,
        totalData: data.count,
      }}
      actions={["search", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddVendor", "true");
          replace();
        },
      }}
    />
  );
};

export default VendorTable;
