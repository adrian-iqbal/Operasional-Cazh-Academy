import { partnerVendorList } from "@/services";
import VendorTable from "./vendor-data-table";

const VendorSetting = async ({ id }: { id: string }) => {
  const vendorData = await partnerVendorList(id);
  const vendor = vendorData.data;
  return <VendorTable {...{ data: vendor, partnerId: id }} />;
};

export default VendorSetting;
