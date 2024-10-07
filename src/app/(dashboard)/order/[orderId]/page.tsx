import { SectionWrapper, Navbar } from "@/components/layouts";
import DetailOrder from "./detail-order";
import { orderDetail } from "@/services";

interface ParamsProp {
  orderId: string;
}

const Page = async ({ params }: { params: ParamsProp }) => {
  const orderData = await orderDetail(params.orderId);
  return (
    <>
      <Navbar title="Detail Order" />
      <SectionWrapper>
        <DetailOrder {...{ order: orderData?.data }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
