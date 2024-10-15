"use client";
import { DataTable, EmptyState } from "@/components/templates";
import { OTPListResponseType, OTPType } from "@/types/otp";
import useColumns from "./columns";
import useActions from "../actions";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any OTP data"
      description="Please add OTP data first"
    />
  );
};

const OTPTable = ({
  data,
  keyword,
}: {
  data: OTPListResponseType;
  keyword: string;
}) => {
  const { columns } = useColumns();
  const { exportAction } = useActions();
  if (!data) return null;
  const otpData = data.data;
  return (
    <DataTable<OTPType>
      data={otpData}
      actionsData={{ export: () => exportAction(otpData, keyword) }}
      actions={["export", "search", "pagination"]}
      columns={columns}
      totalData={data.count}
      ListEmptyComponent={ListEmptyComponent}
    />
  );
};

export default OTPTable;
