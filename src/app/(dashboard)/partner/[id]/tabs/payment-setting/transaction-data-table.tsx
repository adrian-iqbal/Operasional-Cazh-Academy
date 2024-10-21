"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./transaction-columns";
import {
  PaymentMethodType,
  TransactionResponseType,
  TransactionType,
} from "@/types/payment-setting";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any vendor data"
      description="Please add vendor data first"
    />
  );
};

const TransactionTable = ({
  data,
  partnerId,
  paymentMethods,
}: {
  data: TransactionResponseType | undefined;
  partnerId: string;
  paymentMethods: PaymentMethodType[];
}) => {
  const { columns } = useColumns(paymentMethods, partnerId);
  if (!data) return null;

  const vendorData = data.data;

  return (
    <DataTable<TransactionType>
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

export default TransactionTable;
