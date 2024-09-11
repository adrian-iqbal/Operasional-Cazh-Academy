// 'use client';

// import { useState } from 'react';

// import { AddPartnerModal } from '../_modal/add-partner-modal'
import { type PartnerDataType, PartnerSummaryType } from '../partner';
import PartnerSummary from './partner-summary';
import PartnerTable from './partner-table';
import HeaderActionButton from './partner-table/header-action-button';
import SectionHeader from '@/components/core/section-header';

const MainContent = ({
  data,
  partnerSummary,
}: {
  data?: PartnerDataType[];
  partnerSummary?: PartnerSummaryType;
}) => {
  // const [isVisible, setIsVisible] = useState(false);
  return (
    <>
      <SectionHeader title="Partners">
        <HeaderActionButton {...{ data }} />
      </SectionHeader>
      <PartnerSummary {...{ partnerSummary }} />
      <PartnerTable {...{ data }} />

      {/* <AddPartnerModal {...{ isVisible, setIsVisible }} /> */}
    </>
  );
};

export default MainContent;
