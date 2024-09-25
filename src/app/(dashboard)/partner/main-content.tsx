// import AddPartnerModal from '../_modal/add-partner-modal';
import { type PartnerDataType, PartnerSummaryType } from '@/types/partner';
import PartnerSummary from './_components/partner-summary';
import PartnerTable from './data-table';
import SectionHeader from '@/components/core/section-header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const MainContent = ({
  data,
  partnerSummary,
}: {
  data?: PartnerDataType[];
  partnerSummary?: PartnerSummaryType;
}) => {
  return (
    <>
      <SectionHeader title="Partners" />
      <PartnerSummary {...{ partnerSummary }} />
      <Link href="/partner/add">
        <Button>Add Partner</Button>
      </Link>
      <PartnerTable {...{ data }} />
    </>
  );
};

export default MainContent;
