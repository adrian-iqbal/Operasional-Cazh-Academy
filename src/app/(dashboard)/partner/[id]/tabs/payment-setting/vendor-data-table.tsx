"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./vendor-columns";
import { VendorResponseType, VendorType } from "@/types/payment-setting";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any vendor data"
      description="Please add vendor data first"
    />
  );
};

const VendorTable = ({
  data,
  partnerId,
}: {
  data: VendorResponseType | undefined;
  partnerId: string;
}) => {
  const { columns } = useColumns(partnerId);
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
      actions={["search", "pagination"]}
    />
  );
};

export default VendorTable;
