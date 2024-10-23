import { Badge } from "@/components/ui/badge";
import { PaymentMethodType, VendorType } from "@/types/payment-setting";
import { ColumnDef } from "@tanstack/react-table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DetailPaymentMethodModal from "./detail-payment-method-modal";
import DeletePaymentMethodModal from "./delete-payment-method-modal";

export default function useColumns(vendors: VendorType[]) {
  const columns: ColumnDef<PaymentMethodType>[] = [
    {
      header: "Logo",
      accessorKey: "logo",
      cell: ({ row }) => (
        <div className="flex justify-center items-center w-full h-full">
          <Avatar rounded={false} className="w-14 h-14">
            <AvatarImage src={row.original.logo} className="object-contain" />
            <AvatarFallback rounded={false}>{row.original.name}</AvatarFallback>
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
        <div className="prose text-foreground text-xs">
          <ul>
            {row.original.vendors.map((vendor) => (
              <li key={vendor.id}>{vendor.name}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      header: "Action",
      accessorKey: "action",
      cell: ({ row }) => (
        <div className="flex justify-center items-center gap-2">
          <DetailPaymentMethodModal
            paymentMethod={row.original}
            vendors={vendors}
          />
          <DeletePaymentMethodModal paymentMethod={row.original} />
        </div>
      ),
    },
  ];

  return { columns };
}
