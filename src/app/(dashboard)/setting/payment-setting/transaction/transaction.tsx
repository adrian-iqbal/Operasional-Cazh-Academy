import { TransactionResponseType } from "@/types/payment-setting";
import TransactionTable from "./data-table";

const TransactionPage = ({ data }: { data: TransactionResponseType }) => {
  return <TransactionTable {...{ data }} />;
};

export default TransactionPage;
