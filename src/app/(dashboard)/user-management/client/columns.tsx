import { ClientType } from "@/types/client";
import { ColumnDef } from "@tanstack/react-table";
import EditClientModal from "./edit-client-modal";

export default function useColumns() {
  const columns: ColumnDef<ClientType>[] = [
    {
      header: "Name",
      accessorKey: "name",
    },
    {
      header: "Expiration",
      accessorKey: "expiration",
    },
    {
      header: "API Key",
      accessorKey: "apiKey",
    },
    {
      header: "API Secret",
      accessorKey: "apiSecret",
    },
    {
      header: "Action",
      accessorKey: "action",
      cell: ({ row }) => <EditClientModal client={row.original} />,
    },
  ];

  return { columns };
}
