"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { PinResponseType, PinType } from "@/types/pin";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any PIN data"
      description="Please add PIN data first"
    />
  );
};

const PinTable = ({ data }: { data: PinResponseType }) => {
  const { columns } = useColumns();
  if (!data) return null;
  const pinData = data.data;
  return (
    <DataTable<PinType>
      data={pinData}
      actions={["search", "pagination"]}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default PinTable;
