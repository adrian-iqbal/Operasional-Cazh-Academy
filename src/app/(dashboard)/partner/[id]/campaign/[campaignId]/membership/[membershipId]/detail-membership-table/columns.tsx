import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { PartnerCampaignDetailMembershipType } from "@/types/partner";
import { Button } from "@/components/ui/button";
import { Pencil } from "@phosphor-icons/react/dist/ssr";
import { ColumnDef } from "@tanstack/react-table";
import { formatCurrency } from "@/lib/helpers";

const columns: ColumnDef<PartnerCampaignDetailMembershipType>[] = [
  {
    header: "Date",
    accessorKey: "createdAt",
  },
  {
    header: "identifyId",
    accessorKey: "card.identifyId",
  },
  {
    header: "QR Code",
    accessorKey: "card.qrcode.code",
  },
  {
    header: "Card No",
    accessorKey: "card.cardNo",
  },
  {
    header: "User",
    cell: ({ row }) => (
      <p>
        {row.original.card.user
          ? `${row.original.card?.user?.name} - ${row.original.card?.user?.email} - ${row.original.card?.user?.phoneNumber}`
          : "-"}
      </p>
    ),
  },
  {
    header: "Card Default PIN",
    accessorKey: "card.cardPinDefault",
  },
  {
    header: "Total Balance",
    accessorKey: "totalBalance",
    accessorFn: ({ totalBalance }) => formatCurrency(Number(totalBalance)),
  },
  {
    header: "Status",
    cell: ({ row }) => (
      <Badge
        variant={row.original.card?.status === "active" ? "success" : "pending"}
      >
        {row.original.card?.status}
      </Badge>
    ),
  },
  {
    header: "Action",
    cell: ({ row }) => (
      <div className="flex gap-2 items-center justify-center">
        <Link href={`/card/${row.original.card.cardNo}`}>
          <Button size={"sm"}>
            <Pencil />
          </Button>
        </Link>
      </div>
    ),
  },
];

export default columns;
