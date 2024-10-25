import { Badge } from "@/components/ui/badge";
import { formatDateSeparator } from "@/lib/helpers";
import { ColumnDef } from "@tanstack/react-table";
import { UserType } from "@/types/auth";

export default function useColumns() {
  const columns: ColumnDef<UserType>[] = [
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
  ];
  return { columns };
}
