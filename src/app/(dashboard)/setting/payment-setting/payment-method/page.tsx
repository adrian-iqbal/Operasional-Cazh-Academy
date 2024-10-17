import { SectionWrapper, Navbar } from "@/components/layouts";
import PaymentMethod from "./payment-method";
import { paymentMethodList } from "@/services";
export const dynamic = "force-dynamic";

const Page = async () => {
  const paymentMethodData = await paymentMethodList();

  const paymentMethod = paymentMethodData.data;
  return (
    <>
      <Navbar title="Payment Methods" />

      <SectionWrapper>
        <PaymentMethod {...{ data: paymentMethod }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
