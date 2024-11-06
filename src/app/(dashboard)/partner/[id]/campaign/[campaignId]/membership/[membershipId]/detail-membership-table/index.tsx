"use client";
import { DataTable } from "@/components/templates";
import columns from "./columns";
import { PartnerCampaignDetailMembershipType } from "@/types/partner";

const PartnerCampaignDetailMembershipTable = ({
  data,
  onItemClick,
}: {
  data: PartnerCampaignDetailMembershipType[];
  onItemClick: (item: PartnerCampaignDetailMembershipType) => void;
}) => {
  if (!data) return null;

  return (
    <DataTable {...{ data, columns, onItemClick }} title="Detail Card List" />
  );
};

export default PartnerCampaignDetailMembershipTable;
