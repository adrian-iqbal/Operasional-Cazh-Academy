import { PaymentMethodResponseType } from "@/types/payment-setting";
import PaymentMethodTable from "./data-table";
// import AddVendorModal from "./add-vendor-modal";

const PaymentMethod = ({ data }: { data: PaymentMethodResponseType }) => {
  return (
    <>
      <PaymentMethodTable {...{ data }} />
      {/* <AddVendorModal /> */}
    </>
  );
};

export default PaymentMethod;
