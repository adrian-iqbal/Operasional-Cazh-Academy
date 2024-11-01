import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/helpers";
import { PartnerProductVariant } from "@/types/partner";
import { ColumnDef } from "@tanstack/react-table";
import DetailVariantModal from "./detail-variant-modal";
import DeleteVariantModal from "./delete-variant-modal";

export default function useColumns(partnerId: string) {
  const columns: ColumnDef<PartnerProductVariant>[] = [
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "HPP",
      accessorKey: "hpp",
    },
    {
      header: "Price",
      accessorKey: "price",
      accessorFn: ({ price }) => formatCurrency(price),
    },
    {
      header: "Stock",
      accessorKey: "stock",
    },
    {
      header: "Unit",
      accessorKey: "unit",
    },
    {
      header: "Precision",
      accessorKey: "precision",
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <Badge
            variant={
              row.original.status == "active" ? "default" : "destructive"
            }
            className="capitalize"
          >
            {row.original.status}
          </Badge>
        </div>
      ),
    },
    {
      header: "Action",
      cell: ({ row }) => (
        <div className="flex items-center justify-center gap-2">
          <DetailVariantModal variant={row.original} partnerId={partnerId} />
          <DeleteVariantModal variant={row.original} partnerId={partnerId} />
        </div>
      ),
    },
  ];

  return { columns };
}
