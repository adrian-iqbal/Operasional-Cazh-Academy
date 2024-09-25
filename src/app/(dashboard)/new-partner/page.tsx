import { partnerList } from '@/services';
import { PartnerListResponseType } from '@/types/partner';
import DataTable from './data-table';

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

  return (
    <section className="p-8 max-w-4xl mx-auto">
      <DataTable
        data={partnerData?.data?.data}
        totalData={partnerData?.data?.count}
      />
    </section>
  );
};

export default PartnerPage;
