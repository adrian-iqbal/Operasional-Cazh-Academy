import { UserResponseType } from "@/types/auth";
import SalesTable from "./data-table";
const SalesPage = ({ data }: { data: UserResponseType }) => {
  return <SalesTable {...{ data }} />;
};

export default SalesPage;
