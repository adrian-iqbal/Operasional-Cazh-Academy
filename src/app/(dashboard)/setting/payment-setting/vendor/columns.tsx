import { VendorType } from "@/types/payment-setting";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import DetailVendorModal from "./detail-vendor-modal";
import CodeBlock from "@/components/ui/codeblock";

export default function useColumns() {
  const columns: ColumnDef<VendorType>[] = [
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
      header: "Action",
      accessorKey: "action",
      cell: ({ row }) => <DetailVendorModal vendor={row.original} />,
    },
  ];

  return { columns };
}
