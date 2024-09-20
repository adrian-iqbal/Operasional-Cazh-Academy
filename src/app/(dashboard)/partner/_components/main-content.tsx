// import AddPartnerModal from '../_modal/add-partner-modal';
import { type PartnerDataType, PartnerSummaryType } from '../partner';
import PartnerSummary from './partner-summary';
import PartnerTable from './partner-table';
import HeaderActionButton from './partner-table/header-action-button';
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
      <SectionHeader title="Partners">
        <HeaderActionButton {...{ data }} />
      </SectionHeader>
      <PartnerSummary {...{ partnerSummary }} />
      <Link href="/partner/add">
        <Button>Add Partner</Button>
      </Link>
      <PartnerTable {...{ data }} />
    </>
  );
};

export default MainContent;
