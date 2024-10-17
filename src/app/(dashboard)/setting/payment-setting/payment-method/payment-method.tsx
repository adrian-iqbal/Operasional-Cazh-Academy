import {
  PaymentMethodResponseType,
  VendorResponseType,
} from "@/types/payment-setting";
import PaymentMethodTable from "./data-table";
// import AddVendorModal from "./add-vendor-modal";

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
      {/* <AddVendorModal /> */}
    </>
  );
};

export default PaymentMethod;
