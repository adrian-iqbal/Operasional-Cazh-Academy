"use client";

import { DataTable } from "@/components/templates";

import { EmptyState } from "@/components/templates";
import useColumns from "./columns";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      {...{
        title: "This campaign doesn't have any wallet data",
        description: "Please add wallet data first",
      }}
    />
  );
};

import { CampaignWalletType } from "./columns";
import { useCurrentParams } from "@/hooks";

const PartnerCampaignWalletTable = ({
  data,
  onItemClick,
}: {
  data: CampaignWalletType[] | undefined;
  onItemClick: (item: CampaignWalletType) => void;
}) => {
  const { currentParams, replace } = useCurrentParams();
  const { columns } = useColumns(onItemClick);
  if (!data) return null;

  return (
    <DataTable
      actions={["pagination", "add"]}
      title="Wallet List"
      actionsData={{
        add: () => {
          currentParams.set("isAddWallet", "true");
          replace();
        },
      }}
      {...{ data, columns, ListEmptyComponent }}
    />
  );
};

export default PartnerCampaignWalletTable;
