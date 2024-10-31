import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@tanstack/react-table";
import { formatDateSeparator } from "@/lib/helpers";
import { PartnerProductCategoryByIdType } from "@/types/partner";
import { Button } from "@/components/ui/button";
import { Pencil } from "@phosphor-icons/react/dist/ssr";
import { useCurrentParams } from "@/hooks";

export default function useColumns(
  onClick: (i: PartnerProductCategoryByIdType) => void
) {
  const { currentParams, replace } = useCurrentParams();
  const columns: ColumnDef<PartnerProductCategoryByIdType>[] = [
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
          <Button
            size="sm"
            onClick={() => {
              currentParams.set("selectedProductCategory", row.original.id);
              replace();
              onClick(row.original);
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
