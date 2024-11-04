import { ColumnDef } from "@tanstack/react-table";
import { formatDateSeparator } from "@/lib/helpers";
import { PartnerCampaignMembershipBatch } from "@/types/partner";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

export default function useColumns(partnerId: string, campaignId: string) {
  const columns: ColumnDef<PartnerCampaignMembershipBatch>[] = [
    {
      header: "Date",
      accessorKey: "createdAt",
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt) }) || "-",
    },
    {
      header: "Batch",
      accessorKey: "name",
    },
    {
      header: "Qty",
      accessorKey: "qty",
    },
    {
      header: "Total Balance",
      accessorKey: "totalBalance",
    },
    {
      header: "Physical Card",
      cell: ({ row }) => <p>{`${row.original.physicalCard}`}</p>,
    },
    {
      header: "Processed",
      accessorKey: "processedAt",
      accessorFn: ({ processedAt }) =>
        processedAt
          ? formatDateSeparator({ param: new Date(processedAt) })
          : "-",
    },
    {
      header: "Action",
      cell: ({ row }) => (
        <div className="flex gap-2 items-center justify-center">
          <Link
            href={`/partner/${partnerId}/campaign/${campaignId}/membership/${row.original.id}`}
          >
            <Button size={"sm"}>
              <Pencil />
            </Button>
          </Link>
        </div>
      ),
    },
  ];

  return { columns };
}
