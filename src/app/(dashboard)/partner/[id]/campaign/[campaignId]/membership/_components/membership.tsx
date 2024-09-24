'use client';
import React from 'react';
import PartnerCampaignMembershipTable from '../membership-table';
import { useRouter } from 'next/navigation';
import { PartnerCampaignMembershipBatch } from '@/app/(dashboard)/partner/partner';
import PartnerCampaignMembershipModal from '../../../../_modal/partner-campaign-membership-modal';


type Props = {
  data: { MembershipBatches: PartnerCampaignMembershipBatch[] };
  id: string;
  campaignId: string;
};

const Membership = ({ data, id, campaignId }: Props) => {
  const router = useRouter();

  const onItemClick = (item: PartnerCampaignMembershipBatch) => {
    router.push(
      `/partner/${id}/campaign/${campaignId}/membership/${item.id.toString()}`,
    );
  };

  return (
    <div>
      <div className="px-4 pt-4">
        <PartnerCampaignMembershipModal {...{ partnerId: id, campaignId }} />
      </div>
      <PartnerCampaignMembershipTable
        {...{ id, data: data?.MembershipBatches, onItemClick }}
      />
    </div>
  );
};

export default Membership;
