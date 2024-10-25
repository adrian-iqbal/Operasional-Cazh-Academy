"use client";
import { DataTable, EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { useCurrentParams } from "@/hooks";
import { UserResponseType, UserType } from "@/types/auth";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any user data"
      description="Please add user data first"
    />
  );
};

const UserTable = ({ data }: { data: UserResponseType | undefined }) => {
  const { columns } = useColumns();
  const { currentParams, replace } = useCurrentParams();

  if (!data) return null;

  const userData = data?.data;

  return (
    <DataTable<UserType>
      data={userData}
      actions={["search", "pagination", "add", "detail"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddUser", "true");
          replace();
        },

        detail: (id?: string) => {
          currentParams.set("selectedUser", id as string);
          replace();
        },
      }}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default UserTable;
