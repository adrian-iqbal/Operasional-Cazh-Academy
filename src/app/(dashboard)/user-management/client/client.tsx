import { ClientResponseType } from "@/types/client";
import ClientTable from "./data-table";

const ClientPage = ({ data }: { data: ClientResponseType }) => {
  return <ClientTable {...{ data }} />;
};

export default ClientPage;
