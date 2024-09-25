'use client';

import { useRouter } from 'next/navigation';
import PartnerCampaignDetailMembershipTable from './detail-membership-table';
import { PartnerCampaignDetailMembershipType } from '@/types/partner';

const MainContent = ({
  data,
  id,
}: {
  data: PartnerCampaignDetailMembershipType[];
  id: string;
}) => {
  const router = useRouter();
  const onItemClick = (item: PartnerCampaignDetailMembershipType) => {
    router.push(`/card/${item.card.cardNo}`);
  };

  return (
    <PartnerCampaignDetailMembershipTable {...{ data, id, onItemClick }} />
  );
};

export default MainContent;
