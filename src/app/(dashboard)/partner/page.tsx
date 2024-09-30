import { Metadata } from 'next';
import { PartnerListResponseType } from '@/types/partner';
import { partnerList } from '@/services/partner-service';
import PartnerTable from './data-table';
import { Navbar } from '@/components/layouts';

export const metadata: Metadata = {
  title: 'Partner',
};

const PartnerPage = async ({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) => {
  const page = Number(searchParams['page'] ?? '1');
  const perPage = Number(searchParams['perPage'] ?? '10');
  const keyword = Array.isArray(searchParams['keyword'])
    ? searchParams['keyword'][0]
    : searchParams['keyword'] ?? '';

  const partnerData: PartnerListResponseType | undefined = await partnerList({
    page,
    perPage,
    keyword,
  });
  const data = partnerData?.data?.data;

  return (
    <>
      <Navbar title="Partner" />
      <PartnerTable {...{ data }} totalData={partnerData?.data?.count} />
    </>
  );
};

export default PartnerPage;
