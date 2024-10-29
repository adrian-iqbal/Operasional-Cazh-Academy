"use client";
import { DataTable } from "@/components/templates";
import { PartnerCampaignByIdType } from "@/types/partner";
import { EmptyState } from "@/components/templates";
import columns from "./columns";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: `This partner doesn't have any campaign data`,
        description: "Please add campaign data first",
      }}
    />
  );
};

const PartnerCampaignTable = ({
  data,
}: {
  data: PartnerCampaignByIdType[] | undefined;
}) => {
  if (!data) return null;

  return (
    <DataTable
      actions={["export", "pagination"]}
      title="Campaign List"
      {...{ data, columns, ListEmptyComponent, totalData: data.length }}
    />
  );
};

export default PartnerCampaignTable;
