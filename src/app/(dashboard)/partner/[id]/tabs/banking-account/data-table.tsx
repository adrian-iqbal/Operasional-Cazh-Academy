"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { useCurrentParams } from "@/hooks";
import { BankType, PartnerBankingAccountType } from "@/types/partner";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any banking account data"
      description="Please add banking account data first"
    />
  );
};

interface BankingAccountTableProps {
  data: PartnerBankingAccountType[] | undefined;
  disburseBank: BankType[];
  partnerId: string;
}

const BankingAccountTable = ({
  data,
  disburseBank,
  partnerId,
}: BankingAccountTableProps) => {
  const { currentParams, replace } = useCurrentParams();
  const { columns } = useColumns(disburseBank, partnerId);
  if (!data) return null;

  return (
    <DataTable<PartnerBankingAccountType>
      {...{
        data,
        columns,
        ListEmptyComponent,
        totalData: data.length,
      }}
      actions={["search", "pagination", "add"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddBankingAccount", "true");
          replace();
        },
      }}
    />
  );
};

export default BankingAccountTable;
