'use client';

import { PartnerCampaignByIdType } from '@/app/(dashboard)/partner/partner';
import PartnerCampaignModal from '../../../_modal/partner-campaign-modal';
import PartnerCampaignTable from '../campaign-table';
import { Button } from '@/components/ui/button';
import { useCurrentParams } from '@/hooks';

const Campaign = ({
  data,
  id,
}: {
  data: PartnerCampaignByIdType[];
  id: string;
}) => {
  const { currentParams, replace } = useCurrentParams();
  const onAddCampaign = () => {
    currentParams.set('isAddCampaign', 'true');
    replace();
  };
  return (
    <div>
      <div className="py-4">
        <Button onClick={onAddCampaign}>Add Campaign</Button>
        <PartnerCampaignModal {...{ partnerId: id }} />
      </div>
      <PartnerCampaignTable {...{ data }} />
    </div>
  );
};

export default Campaign;
