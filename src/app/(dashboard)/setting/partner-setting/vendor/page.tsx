import { SectionWrapper, Navbar } from "@/components/layouts";
import VendorTable from "./data-table";
import { partnerListVendorList } from "@/services";
import { VendorType } from "@/types/payment-setting";
export const dynamic = "force-dynamic";

const Page = async () => {
  const vendorData = (await partnerListVendorList()) as {
    message: string;
    data: { count: number; data: VendorType[] };
  };
  const vendor = vendorData.data;
  return (
    <>
      <Navbar title="Partner Vendor" />
      <SectionWrapper>
        <VendorTable {...{ data: vendor }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
