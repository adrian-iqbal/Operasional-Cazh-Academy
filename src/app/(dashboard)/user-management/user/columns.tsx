import { Badge } from "@/components/ui/badge";
import { formatDateSeparator } from "@/lib/helpers";
import { ColumnDef } from '@/types/data-table';
import { UserType } from "@/types/auth";
import { useCurrentParams } from "@/hooks";
import { Button } from "@/components/ui/button";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

export default function useColumns() {
  const { currentParams, replace } = useCurrentParams();
  const columns: ColumnDef<UserType>[] = [
    {
      header: "ID",
      accessorKey: "id",
    },
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Email",
      accessorKey: "email",
    },
    {
      header: "Phone",
      accessorKey: "phoneNumber",
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <Badge
          variant={row.original.status == "active" ? "default" : "destructive"}
        >
          {row.original.status}
        </Badge>
      ),
    },
    {
      header: "Last Access",
      accessorKey: "lastAccess",
      accessorFn: ({ lastAccess }) =>
        formatDateSeparator({ param: new Date(lastAccess) }) ?? "-",
    },
    {
      header: "Action",
      cell: ({ row }) => (
        <Button
          size={"sm"}
          onClick={() => {
            currentParams.set("selectedUser", row.original.id);
            replace();
          }}
        >
          <Pencil />
        </Button>
      ),
    },
  ];
  return { columns };
}
