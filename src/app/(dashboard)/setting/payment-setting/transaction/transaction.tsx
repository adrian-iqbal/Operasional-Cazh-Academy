import TransactionTable from "./data-table";
import AddTransactionModal from "./add-transaction-modal";
import { SearchParamsType } from "@/types/general";
import { paymentMethodList, transactionList } from "@/services";

interface TransactionPageProps {
  searchParams: SearchParamsType;
  type: string;
}

const TransactionPage = async ({
  searchParams,
  type = "",
}: TransactionPageProps) => {
  const perPage = Number(searchParams.perPage || "10");
  const page = Number(searchParams.page || "1");
  const keyword = searchParams.keyword || "";
  const transactionData = await transactionList(perPage, page, keyword, type);
  const paymentMethodData = await paymentMethodList(1, 10000);
  const paymentMethods = paymentMethodData?.data;
  const transactions = transactionData?.data;
  return (
    <>
      <TransactionTable {...{ data: transactions, paymentMethods }} />
      <AddTransactionModal {...{ paymentMethods: paymentMethods.data, type }} />
    </>
  );
};

export default TransactionPage;
