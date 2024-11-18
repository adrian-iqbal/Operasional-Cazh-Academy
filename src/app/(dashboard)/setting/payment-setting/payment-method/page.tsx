import { SectionWrapper, Navbar } from "@/components/layouts";
import PaymentMethod from "./payment-method";
import { paymentMethodList, vendorList } from "@/services";
export const dynamic = "force-dynamic";
import { SearchParamsType } from "@/types/general";

const Page = async ({
  searchParams = {
    perPage: `10`,
    page: `1`,
  },
}: {
  searchParams: SearchParamsType;
}) => {
  const page = parseInt(searchParams.page ?? "1");
  const perPage = parseInt(searchParams.perPage ?? "10");
  const paymentMethodData = await paymentMethodList(perPage, page);
  const vendorData = await vendorList();

  const paymentMethod = paymentMethodData.data;
  const vendors = vendorData.data;
  return (
    <>
      <Navbar title="Payment Methods" />

      <SectionWrapper>
        <PaymentMethod {...{ data: paymentMethod, vendors }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
