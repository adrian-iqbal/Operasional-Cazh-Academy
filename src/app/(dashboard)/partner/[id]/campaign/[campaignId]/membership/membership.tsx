"use client";
import React from "react";
import PartnerCampaignMembershipTable from "./data-table";
// import { useRouter } from 'next/navigation';
import { PartnerCampaignMembershipBatch } from "@/types/partner";
import PartnerCampaignMembershipModal from "../../../components/partner-campaign-membership-modal";

type Props = {
  data: { MembershipBatches: PartnerCampaignMembershipBatch[] };
  id: string;
  campaignId: string;
};

const Membership = ({ data, id, campaignId }: Props) => {
  // const router = useRouter();

  // const onItemClick = (item: PartnerCampaignMembershipBatch) => {
  //   router.push(
  //     `/partner/${id}/campaign/${campaignId}/membership/${item.id.toString()}`,
  //   );
  // };

  return (
    <div>
      <div className="px-4 pt-4">
        <PartnerCampaignMembershipModal {...{ partnerId: id, campaignId }} />
      </div>
      <PartnerCampaignMembershipTable
        {...{ id, data: data?.MembershipBatches }}
      />
    </div>
  );
};

export default Membership;
