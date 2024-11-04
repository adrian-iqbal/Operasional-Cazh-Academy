import { PartnerCampaignByIdType } from "@/types/partner";
import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@tanstack/react-table";
import { formatDateSeparator } from "@/lib/helpers";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

export default function useColumns(partnerId: string) {
  const columns: ColumnDef<PartnerCampaignByIdType>[] = [
    {
      header: "Date",
      accessorKey: "createdAt",
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt) }) || "-",
    },
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <Badge
          variant={row.original.status === "active" ? "success" : "failed"}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      header: "Action",
      cell: ({ row }) => (
        <div className="flex gap-2 items-center justify-center">
          <Link href={`/partner/${partnerId}/campaign/${row.original.id}`}>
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
