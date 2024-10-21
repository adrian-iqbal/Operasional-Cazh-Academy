import { paymentMethodList, partnerTransactionList } from "@/services";
import TransactionTable from "./transaction-data-table";

const TransactionSetting = async ({ id }: { id: string }) => {
  const transactionData = await partnerTransactionList(id);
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
