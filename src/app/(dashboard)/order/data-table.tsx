"use client";
import { OrderResponseType, OrderType } from "@/types/order";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { orderTypes } from "@/constants/order";
import useActions from "./actions";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any order data"
      description="Please add order data first"
    />
  );
};

interface OrderTableProps {
  data: OrderResponseType;
  keyword: string;
  payload: {
    orderType?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  };
}

const OrderTable = ({ data, keyword, payload }: OrderTableProps) => {
  const { columns } = useColumns();
  const { exportAction } = useActions();

  const orderData = data?.data;

  return (
    <DataTable<OrderType>
      filterData={[
        {
          key: "type",
          label: "Order Type",
          data: orderTypes.map((type) => ({
            label: type.name,
            value: type.id,
          })),
        },
        {
          key: "status",
          label: "Status",
          data: [
            { label: "All", value: "all" },
            { label: "Success", value: "success" },
            { label: "Pending", value: "pending" },
            { label: "Failed", value: "failed" },
          ],
        },
      ]}
      data={orderData}
      actions={["export", "search", "pagination", "filter", "range-date"]}
      actionsData={{
        export: () =>
          exportAction(keyword, {
            orderType: payload.orderType,
            status: payload.status,
          }),
      }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default OrderTable;
