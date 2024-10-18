import {
  PaymentMethodResponseType,
  TransactionResponseType,
} from "@/types/payment-setting";
import TransactionTable from "./data-table";

interface TransactionPageProps {
  data: TransactionResponseType;
  paymentMethods: PaymentMethodResponseType;
}

const TransactionPage = ({ data, paymentMethods }: TransactionPageProps) => {
  return <TransactionTable {...{ data, paymentMethods }} />;
};

export default TransactionPage;
