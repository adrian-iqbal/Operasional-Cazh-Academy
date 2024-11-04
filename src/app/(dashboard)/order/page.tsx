import { SectionWrapper, Navbar } from "@/components/layouts";
import { orderList } from "@/services";
import OrderPage from "./order";

type SearchParamsType = {
  [key: string]: string | undefined;
};

const Page = async ({
  searchParams = {
    page: `1`,
    perPage: "10",
  },
}: {
  searchParams: SearchParamsType;
}) => {
  const page = Number(searchParams["page"] ?? "1");
  const perPage = Number(searchParams["perPage"] ?? "10");
  const keyword = searchParams["keyword"] ?? "";
  const orderType = searchParams["type"] ?? "";
  const status = searchParams["status"] ?? "";

  const order = await orderList(perPage, page, keyword, {
    orderType: orderType == "all" ? "" : orderType,
    status: status == "all" ? "" : status,
  });
  const orderData = order?.data ?? [];
  return (
    <>
      <Navbar title="Order" />
      <SectionWrapper>
        <OrderPage
          {...{
            data: orderData,
            keyword,
            payload: { orderType: orderType == "all" ? "" : orderType },
          }}
        />
      </SectionWrapper>
    </>
  );
};

export default Page;
