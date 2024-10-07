import { SectionWrapper, Navbar } from '@/components/layouts';
import { orderList } from '@/services';
import OrderPage from './order';

type SearchParamsType = {
  [key: string]: string | undefined;
};

const Page = async ({
  searchParams = {
    page: `1`,
    perPage: '10',
  },
}: {
  searchParams: SearchParamsType;
}) => {
  const page = Number(searchParams['page'] ?? '1');
  const perPage = Number(searchParams['perPage'] ?? '10');
  const keyword = searchParams['keyword'] ?? '';

  const order = await orderList(perPage, page, keyword);
  const orderData = order?.data;
  return (
    <>
      <Navbar title="Order" />
      <SectionWrapper>
        <OrderPage {...{ data: orderData }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
