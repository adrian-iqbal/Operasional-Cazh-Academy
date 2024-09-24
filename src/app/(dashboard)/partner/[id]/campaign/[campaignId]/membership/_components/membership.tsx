'use client';
import React from 'react';
import PartnerCampaignMembershipTable from '../membership-table';
import HeaderActionButton from '../membership-table/header-action-button';
import { useCurrentParams } from '@/hooks';
import { useRouter } from 'next/navigation';
import { PartnerCampaignMembershipBatch } from '@/app/(dashboard)/partner/partner';
// import  PartnerCampaignMembershipModal  from '../../../../_modal/partner-campaign-membership-modal'

type Props = {
  data: { MembershipBatches: PartnerCampaignMembershipBatch[] };
  id: string;
  campaignId: string;
};

const Membership = ({ data, id, campaignId }: Props) => {
  const router = useRouter();
  const { currentParams, replace } = useCurrentParams();

  const setIsVisible = (v: boolean) => {
    if (v) {
      currentParams.set('isAddMembership', 'true');
      replace();
    } else {
      if (currentParams.has('selectedMembership')) {
        currentParams.delete('selectedMembership');
      }
      if (currentParams.has('isAddMembership')) {
        currentParams.delete('isAddMembership');
      }
      replace();
      router.refresh();
    }
  };
  const onItemClick = (item: PartnerCampaignMembershipBatch) => {
    router.push(
      `/partner/${id}/campaign/${campaignId}/membership/${item.id.toString()}`,
    );
  };

  return (
    <div>
      <div className="px-4 pt-4">
        <HeaderActionButton {...{ setIsVisible }} />
      </div>
      <PartnerCampaignMembershipTable
        {...{ id, data: data?.MembershipBatches, onItemClick }}
      />
      {/* <PartnerCampaignMembershipModal {...{ id, campaignId, isVisible, setIsVisible }} /> */}
    </div>
  );
};

export default Membership;
