import { Metadata } from 'next';
import { PartnerListResponseType, PartnerSummaryResponseType } from './partner';
import { partnerList, getPartnerSummary } from '@/services/partner-service';
import MainContent from './_components/main-content';
import SectionWrapper from '@/components/core/section-wrapper';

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

  const partnerSummaryData: PartnerSummaryResponseType =
    await getPartnerSummary();
  const partnerSummary = partnerSummaryData?.data;

  return (
    <>
      <SectionWrapper totalData={partnerData?.data?.count} isWithFooter={false}>
        <MainContent {...{ data, partnerSummary }} />
      </SectionWrapper>
    </>
  );
};

export default PartnerPage;
