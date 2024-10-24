import { BankType, PartnerBankingAccountType } from "@/types/partner";
import { ColumnDef } from "@tanstack/react-table";
import DetailPartnerBankingAccountModal from "../../components/detail-partner-banking-account-modal";
import DeletePartnerBankingAccountModal from "../../components/delete-partner-banking-account-modal";

export default function useColumns(
  disburseBank: BankType[],
  partnerId: string
) {
  const columns: ColumnDef<PartnerBankingAccountType>[] = [
    {
      header: "Nama Rekening",
      accessorKey: "accountHolderName",
    },
    {
      header: "Nomor Rekening",
      accessorKey: "accountNumber",
    },
    {
      header: "Nama Bank",
      accessorKey: "bank",
    },
    {
      header: "Action",
      accessorKey: "action",
      cell: ({ row }) => (
        <div className="flex justify-center items-center gap-2">
          <DetailPartnerBankingAccountModal
            bankingAccount={row.original}
            disburseBank={disburseBank}
            partnerId={partnerId}
          />
          <DeletePartnerBankingAccountModal
            bankingAccount={row.original}
            partnerId={partnerId}
          />
        </div>
      ),
    },
  ];

  return { columns };
}
