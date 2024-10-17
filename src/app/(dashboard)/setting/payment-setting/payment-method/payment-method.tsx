import {
  PaymentMethodResponseType,
  VendorResponseType,
} from "@/types/payment-setting";
import PaymentMethodTable from "./data-table";
import AddPaymentMethodModal from "./add-payment-method-modal";

const PaymentMethod = ({
  data,
  vendors,
}: {
  data: PaymentMethodResponseType;
  vendors: VendorResponseType;
}) => {
  return (
    <>
      <PaymentMethodTable {...{ data, vendors }} />
      <AddPaymentMethodModal {...{ vendors: vendors.data }} />
    </>
  );
};

export default PaymentMethod;
