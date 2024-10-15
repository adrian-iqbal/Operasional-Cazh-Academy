import { PinResponseType } from "@/types/pin";
import PinTable from "./data-table";

const PinPage = ({ data }: { data: PinResponseType }) => {
  return <PinTable {...{ data }} />;
};

export default PinPage;
