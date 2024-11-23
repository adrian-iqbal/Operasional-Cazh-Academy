"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { ItemOrderType } from "@/types/order";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any item order data"
      description="Please add item order data first"
    />
  );
};

const ItemOrderTable = ({ data }: { data: ItemOrderType[] | undefined }) => {
  const { orderItemColumns } = useColumns();

  if (!data) return null;

  return (
    <DataTable<ItemOrderType>
      data={data}
      title="Transaction Item List"
      actions={["pagination"]}
      columns={orderItemColumns}
      totalData={data.length}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default ItemOrderTable;
