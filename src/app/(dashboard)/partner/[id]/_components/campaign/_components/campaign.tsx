'use client';

import { PartnerCampaignByIdType } from '@/app/(dashboard)/partner/partner';
import PartnerCampaignModal from '../../../_modal/partner-campaign-modal';
import PartnerCampaignTable from '../campaign-table';

const Campaign = ({
  data,
  id,
}: {
  data: PartnerCampaignByIdType[];
  id: string;
}) => {
  return (
    <div>
      <div className="py-4">
        <PartnerCampaignModal {...{ partnerId: id }} />
      </div>
      <PartnerCampaignTable {...{ data }} />
    </div>
  );
};

export default Campaign;
