import { Badge } from "@/components/ui/badge";
import { UserType } from "@/types/auth";
import { ColumnDef } from "@tanstack/react-table";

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
  ];

  return { columns };
}
