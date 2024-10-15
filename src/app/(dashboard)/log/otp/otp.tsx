import { OTPListResponseType } from "@/types/otp";
import OTPTable from "./data-table";

const OTPPage = ({
  data,
  keyword,
}: {
  data: OTPListResponseType;
  keyword: string;
}) => {
  return <OTPTable {...{ data, keyword }} />;
};

export default OTPPage;
