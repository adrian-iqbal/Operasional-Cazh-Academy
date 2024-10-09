"use client";
import { PartnerDataType } from "@/types/partner";
import CardTable from "./data-table";
import { CardDataType } from "@/types/card";

interface CardPageProps {
  data: CardDataType;
  partnerList: PartnerDataType[];
  status: string | null | undefined;
  partnerId: string | null | undefined;
  userStatus: string | null | undefined;
  orderType: string | null | undefined;
  startDate: string;
  endDate: string;
}

const CardPage = async ({
  data,
  partnerList,
  status,
  userStatus,
  startDate,
  endDate,
  orderType,
  partnerId,
}: CardPageProps) => {
  return (
    <>
      <div className="mt-4">
        <CardTable
          {...{
            data,
            partnerList,
            status,
            userStatus,
            orderType,
            startDate,
            endDate,
            partnerId,
          }}
        />
      </div>
    </>
  );
};

export default CardPage;
