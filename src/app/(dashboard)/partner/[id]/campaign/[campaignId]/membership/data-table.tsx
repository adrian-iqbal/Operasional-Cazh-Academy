"use client";

import { DataTable } from "@/components/templates";

import { EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { PartnerCampaignMembershipBatch } from "@/types/partner";
import { useCurrentParams } from "@/hooks";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This campaign doesn't have any membership data",
        description: "Please add membership data first",
      }}
    />
  );
};

const PartnerCampaignMembershipTable = ({
  data,
  partnerId,
  campaignId,
}: {
  data: PartnerCampaignMembershipBatch[];
  partnerId: string;
  campaignId: string;
}) => {
  const { currentParams, replace } = useCurrentParams();
  const { columns } = useColumns(partnerId, campaignId);
  if (!data) return null;

  return (
    <DataTable
      actions={["pagination", "add"]}
      title="Membership List"
      actionsData={{
        add: () => {
          currentParams.set("isAddMembership", "true");
          replace();
        },
      }}
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerCampaignMembershipTable;
