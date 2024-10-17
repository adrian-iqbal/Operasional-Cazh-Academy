"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./columns";
import {
  PaymentMethodResponseType,
  PaymentMethodType,
} from "@/types/payment-setting";
import { useCurrentParams } from "@/hooks";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any Payment Method data"
      description="Please add Payment Method data first"
    />
  );
};

const PaymentMethodTable = ({
  data,
}: {
  data: PaymentMethodResponseType | undefined;
}) => {
  const { columns } = useColumns();
  const { currentParams, replace } = useCurrentParams();
  if (!data) return null;

  const paymentMethodData = data.data;

  return (
    <DataTable<PaymentMethodType>
      {...{
        data: paymentMethodData,
        columns,
        ListEmptyComponent,
        totalData: data.count,
      }}
      actions={["search", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddPaymentMethod", "true");
          replace();
        },
      }}
    />
  );
};

export default PaymentMethodTable;
