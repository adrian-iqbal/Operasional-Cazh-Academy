import { ClientType } from "@/types/client";
import ClientTable from "./data-table";

const ClientPage = ({ data }: { data: ClientType[] }) => {
  return <ClientTable {...{ data }} />;
};

export default ClientPage;
