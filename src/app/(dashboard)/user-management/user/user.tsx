import { UserResponseType, UserType } from "@/types/auth";
import UserTable from "./data-table";
import { PartnerListResponseType, PartnerStoreType } from "@/types/partner";
import EditUserModal from "./edit-user-modal";
import AddUserModal from "./add-user-modal";

const UserPage = ({
  data,
  partners,
  stores,
  user,
  permissions,
}: {
  data: UserResponseType;
  partners: PartnerListResponseType;
  stores: PartnerStoreType[] | null;
  user: UserType;
  permissions: string[];
}) => {
  return (
    <>
      <UserTable {...{ data, partners, stores }} />
      <AddUserModal
        {...{ partners: partners.data.data, stores, permissions }}
      />
      {user && (
        <EditUserModal
          {...{ user, partners: partners.data.data, stores, permissions }}
        />
      )}
    </>
  );
};

export default UserPage;
