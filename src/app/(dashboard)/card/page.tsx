import SectionWrapper from '@/components/layouts/section-wrapper';
import CardPage from './card';
import { cardList } from '@/services';
import { ListCardDataType } from '@/types/card';
import { Navbar } from '@/components/layouts';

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
  const partnerId = searchParams['partnerId'] ?? null;
  const status = searchParams['status'] ?? null;
  const userStatus = searchParams['userStatus'] ?? 'all';
  const cardData: ListCardDataType = await cardList({
    page,
    perPage,
    keyword,
    partnerId,
    status,
    userStatus,
  });
  const data = cardData?.data ?? [];
  return (
    <>
      <Navbar title="Card" />

      <SectionWrapper>
        <CardPage {...{ data }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
