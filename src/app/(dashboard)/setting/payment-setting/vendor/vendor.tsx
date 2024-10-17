import { VendorResponseType } from "@/types/payment-setting";
import VendorTable from "./data-table";
import AddVendorModal from "./add-vendor-modal";

const VendorPage = ({ data }: { data: VendorResponseType }) => {
  return (
    <>
      <VendorTable {...{ data }} />
      <AddVendorModal />
    </>
  );
};

export default VendorPage;
