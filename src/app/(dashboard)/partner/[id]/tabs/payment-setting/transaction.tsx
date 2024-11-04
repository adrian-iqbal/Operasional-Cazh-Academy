import { paymentMethodList, partnerTransactionList } from "@/services";
import TransactionTable from "./transaction-data-table";
import { SearchParamsType } from "@/types/general";

const TransactionSetting = async ({
  id,
  searchParams,
}: {
  id: string;
  searchParams: SearchParamsType;
}) => {
  const type =
    searchParams.type == "all" || !searchParams.type ? "" : searchParams.type;

  const transactionData = await partnerTransactionList(id, type);
  const transaction = transactionData.data;
  const paymentMethodData = await paymentMethodList();
  const paymentMethods = paymentMethodData.data;

  return (
    <TransactionTable
      {...{
        data: transaction,
        partnerId: id,
        paymentMethods: paymentMethods.data,
      }}
    />
  );
};

export default TransactionSetting;
