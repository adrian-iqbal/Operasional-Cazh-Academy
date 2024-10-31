import { PartnerStoreType } from "@/types/partner";
import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@tanstack/react-table";
import { formatDateSeparator } from "@/lib/helpers";
import { Pencil } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { useCurrentParams } from "@/hooks";

export default function useColumns() {
  const { currentParams, replace } = useCurrentParams();

  const columns: ColumnDef<PartnerStoreType>[] = [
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
      header: "Category",
      accessorKey: "category",
    },
    {
      header: "Address",
      accessorKey: "address",
    },
    {
      header: "Phone",
      accessorKey: "phone",
    },
    {
      header: "PIC",
      accessorKey: "pic",
    },
    {
      header: "PIC Phone",
      accessorKey: "picPhone",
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
            size={"sm"}
            onClick={() => {
              currentParams.set("selectedStore", row.original.id);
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
