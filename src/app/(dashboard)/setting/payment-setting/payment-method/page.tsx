export const dynamic = "force-dynamic";
import { SectionWrapper } from "@/components/layouts";
import { Navbar } from "@/components/layouts";
import PaymentSetting from "./payment-setting";
import { SearchParamsType } from "@/types/general";

const Page = ({ searchParams }: { searchParams: SearchParamsType }) => {
  return (
    <>
      <Navbar title="Payment Setting" />
      <SectionWrapper>
        <PaymentSetting {...{ searchParams }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
