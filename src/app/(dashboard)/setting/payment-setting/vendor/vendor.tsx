import { VendorResponseType } from "@/types/payment-setting";
import VendorTable from "./data-table";

const VendorPage = ({ data }: { data: VendorResponseType }) => {
  return <VendorTable {...{ data }} />;
};

export default VendorPage;
