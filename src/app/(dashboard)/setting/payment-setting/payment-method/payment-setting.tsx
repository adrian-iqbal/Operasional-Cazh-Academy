"use server";
import { paymentSettingList } from "@/services";
import { SearchParamsType } from "@/types/general";
import PaymentChannelTable from "./components/data-table";

const TopupCazhpoin = async ({
  searchParams,
}: {
  searchParams: SearchParamsType;
}) => {
  const transactionType = searchParams.type ?? "TOPUP_CAZHPOIN";

  const paymentSettingData = await paymentSettingList({
    transactionType,
  });

  return (
    <PaymentChannelTable
      {...{
        data: paymentSettingData?.data,
        totalData: paymentSettingData?.data.length,
      }}
    />
  );
};

export default TopupCazhpoin;
