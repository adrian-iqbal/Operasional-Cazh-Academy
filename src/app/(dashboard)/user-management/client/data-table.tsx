"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { useCurrentParams } from "@/hooks";
import { ClientResponseType, ClientType } from "@/types/client";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any client data"
      description="Please add client data first"
    />
  );
};

const ClientTable = ({ data }: { data: ClientResponseType | undefined }) => {
  const { columns } = useColumns();
  const { currentParams, replace } = useCurrentParams();

  if (!data) return null;

  return (
    <DataTable<ClientType>
      data={data as unknown as ClientType[]}
      actions={["search", "pagination", "add", "detail"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddClient", "true");
          replace();
        },
      }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default ClientTable;
