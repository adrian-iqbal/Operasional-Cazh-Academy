import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@tanstack/react-table";
import { formatDateSeparator } from "@/lib/helpers";
import { PartnerProductByIdType } from "@/types/partner";
import { Pencil } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function useColumns(partnerId: string) {
  const columns: ColumnDef<PartnerProductByIdType>[] = [
    {
      header: "Updated At",
      accessorKey: "createdAt",
      accessorFn: ({ createdAt }) =>
        formatDateSeparator({ param: new Date(createdAt) }) || "-",
    },
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Category",
      accessorKey: "category",
    },
    {
      header: "Store",
      cell: ({ row }) => <p>{row.original.store?.name}</p>,
    },
    {
      header: "Status",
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
          <Link href={`/partner/${partnerId}/product/${row.original.id}`}>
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
