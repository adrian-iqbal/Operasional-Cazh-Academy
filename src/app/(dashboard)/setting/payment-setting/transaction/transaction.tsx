import {
  PaymentMethodResponseType,
  TransactionResponseType,
} from "@/types/payment-setting";
import TransactionTable from "./data-table";
import AddTransactionModal from "./add-transaction-modal";

interface TransactionPageProps {
  data: TransactionResponseType;
  paymentMethods: PaymentMethodResponseType;
}

const TransactionPage = ({ data, paymentMethods }: TransactionPageProps) => {
  return (
    <>
      <TransactionTable {...{ data, paymentMethods }} />
      <AddTransactionModal {...{ paymentMethods: paymentMethods.data }} />
    </>
  );
};

export default TransactionPage;
