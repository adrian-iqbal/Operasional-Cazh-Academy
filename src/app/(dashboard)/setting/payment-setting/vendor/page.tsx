import { SectionWrapper, Navbar } from "@/components/layouts";
import VendorPage from "./vendor";
import { vendorList } from "@/services";
export const dynamic = "force-dynamic";

const Page = async () => {
  const vendorData = await vendorList();

  const vendor = vendorData.data;
  return (
    <>
      <Navbar title="Vendors" />

      <SectionWrapper>
        <VendorPage {...{ data: vendor }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
