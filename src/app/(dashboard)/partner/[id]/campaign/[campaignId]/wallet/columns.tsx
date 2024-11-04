import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@tanstack/react-table";
import { formatDateSeparator } from "@/lib/helpers";
import { Button } from "@/components/ui/button";
import { useCurrentParams } from "@/hooks";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

export type CampaignWalletType = {
  createdAt: string | null;
  id: string | null;
  name: string | null;
  unit: string | null;
  rate: number | null;
  autoShow?: boolean | null;
  isSuffixUnit?: boolean | null;
  limit?: number | null;
  expiredType: string | null;
  expiredDays: number | null;
  status: string | null;
};

export default function useColumns(
  onClick: (item: CampaignWalletType) => void
) {
  const { currentParams, replace } = useCurrentParams();

  const columns: ColumnDef<CampaignWalletType>[] = [
    {
      header: "Date",
      accessorKey: "createdAt",
      accessorFn: ({ createdAt }) =>
        createdAt ? formatDateSeparator({ param: new Date(createdAt) }) : "-",
    },
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Unit",
      accessorKey: "unit",
    },
    {
      header: "Rate",
      accessorKey: "rate",
    },
    {
      header: "Expired Type",
      accessorKey: "expiredType",
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <Badge
          variant={row.original.status === "active" ? "success" : "pending"}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      header: "Action",
      cell: ({ row }) => (
        <div className="flex gap-2 items-center justify-center">
          <Button
            size={"sm"}
            onClick={() => {
              onClick(row.original);
              currentParams.set("selectedWallet", row.original.id as string);
              replace();
            }}
          >
            <Pencil />
          </Button>
        </div>
      ),
    },
  ];
  return { columns };
}
