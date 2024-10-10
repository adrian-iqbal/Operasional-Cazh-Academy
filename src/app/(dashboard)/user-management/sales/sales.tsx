import { UserResponseType } from "@/types/auth";
import SalesTable from "./data-table";
const SalesPage = ({
  data,
  permissions,
}: {
  data: UserResponseType;
  permissions: string[];
}) => {
  return <SalesTable {...{ data, permissions }} />;
};

export default SalesPage;
