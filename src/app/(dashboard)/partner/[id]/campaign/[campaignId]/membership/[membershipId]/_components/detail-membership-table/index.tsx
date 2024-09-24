'use client';

import DataTable from '@/components/ui/data-table';

import columns from './columns';
import { PartnerCampaignDetailMembershipType } from '@/app/(dashboard)/partner/partner';

const PartnerCampaignDetailMembershipTable = ({
  data,
  onItemClick,
}: {
  data: PartnerCampaignDetailMembershipType[];
  onItemClick: (item: PartnerCampaignDetailMembershipType) => void;
}) => {
  if (!data) return null;

  return <DataTable {...{ data, columns, onItemClick }} />;
};

export default PartnerCampaignDetailMembershipTable;
