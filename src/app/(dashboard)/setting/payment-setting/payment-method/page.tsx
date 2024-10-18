import { SectionWrapper, Navbar } from "@/components/layouts";
import PaymentMethod from "./payment-method";
import { paymentMethodList, vendorList } from "@/services";
export const dynamic = "force-dynamic";

const Page = async () => {
  const paymentMethodData = await paymentMethodList();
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
