import { VendorType } from "@/types/payment-setting";
import { ColumnDef } from "@tanstack/react-table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import CodeBlock from "@/components/ui/codeblock";
import DetailVendorModal from "../../components/detail-partner-vendor-modal";

export default function useColumns(partnerId: string) {
  const vendorColumns: ColumnDef<VendorType>[] = [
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
      header: "Type",
      accessorKey: "type",
      cell: ({ row }) => (
        <Badge variant={"outline"} className="bg-primary/20 border-primary">
          {row.original.type}
        </Badge>
      ),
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
      header: "Settings",
      accessorKey: "settings",
      cell: ({ row }) => (
        <CodeBlock language="json" showLineNumbers={false}>
          {JSON.stringify(row.original.settings, null, 2)}
        </CodeBlock>
      ),
    },
    {
      header: "Overrides",
      accessorKey: "partnerOverride",
      cell: ({ row }) => (
        <div className="flex justify-center items-center">
          <Badge
            variant={row.original.partnerOverride ? "default" : "destructive"}
          >
            {row.original.partnerOverride ? "true" : "false"}
          </Badge>
        </div>
      ),
    },
    {
      header: "Action",
      accessorKey: "action",
      cell: ({ row }) => (
        <div className="flex items-center justify-center">
          <DetailVendorModal vendor={row.original} partnerId={partnerId} />
        </div>
      ),
    },
  ];

  return { vendorColumns };
}
