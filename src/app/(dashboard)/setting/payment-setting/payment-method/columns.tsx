import { Badge } from "@/components/ui/badge";
import { PaymentMethodType } from "@/types/payment-setting";
import { ColumnDef } from "@tanstack/react-table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function useColumns() {
  const columns: ColumnDef<PaymentMethodType>[] = [
    {
      header: "Logo",
      accessorKey: "logo",
      cell: ({ row }) => (
        <div className="flex justify-center items-center w-full h-full">
          <Avatar className="w-14 h-14 ring ring-primary">
            <AvatarImage src={row.original.logo} />
            <AvatarFallback>{row.original.name}</AvatarFallback>
          </Avatar>
        </div>
      ),
    },
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "type",
      accessorKey: "type",
      cell: ({ row }) => (
        <Badge
          variant={"outline"}
          className="bg-primary/20 text-white border-primary"
        >
          {row.original.type}
        </Badge>
      ),
    },
    {
      header: "Code",
      accessorKey: "code",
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
      header: "Vendors",
      accessorKey: "vendors",
      cell: ({ row }) => (
        <ul className="flex flex-col gap-1">
          {row.original.vendors.map((vendor) => (
            <li key={vendor.id}>{vendor.name}</li>
          ))}
        </ul>
      ),
    },
    {
      header: "Action",
      accessorKey: "action",
    },
  ];

  return { columns };
}
