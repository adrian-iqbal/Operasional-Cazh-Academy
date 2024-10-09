"use client";
import { OrderResponseType, OrderType } from "@/types/order";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { useRouter } from "next/navigation";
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
    orderType: string;
    startDate?: string;
    endDate?: string;
  };
}

const OrderTable = ({ data, keyword, payload }: OrderTableProps) => {
  const { columns } = useColumns();
  const router = useRouter();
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
      ]}
      data={orderData}
      actions={["export", "search", "pagination", "detail", "filter"]}
      actionsData={{
        detail: (id) => router.push("/order/" + id),
        export: () =>
          exportAction(keyword, {
            orderType: payload.orderType,
          }),
      }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default OrderTable;
