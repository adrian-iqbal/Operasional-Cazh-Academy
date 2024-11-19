import SectionWrapper from "@/components/layouts/section-wrapper";
import CardPage from "./card";
import { cardList, partnerList } from "@/services";
import { ListCardDataType } from "@/types/card";
import { Navbar } from "@/components/layouts";
import { PartnerListResponseType } from "@/types/partner";
import dayjs from "dayjs";

type SearchParamsType = {
  [key: string]: string | undefined;
};

const Page = async ({
  searchParams = {
    page: `1`,
    perPage: "10",
  },
}: {
  searchParams: SearchParamsType;
}) => {
  const page = Number(searchParams["page"] ?? "1");
  const perPage = Number(searchParams["perPage"] ?? "10");
  const keyword = searchParams["keyword"] ?? "";

  const partnerId =
    searchParams["partnerId"] == "all" ? null : searchParams["partnerId"];
  const status =
    searchParams["status"] == "all" ? null : searchParams["status"] ?? null;
  const userStatus =
    searchParams["userStatus"] == "all" ? null : searchParams["userStatus"];
  const orderType =
    searchParams["orderType"] == "all" ? null : searchParams["orderType"];
  const partnerKeyword =
    searchParams["partnerKeyword"] == "all"
      ? ""
      : searchParams["partnerKeyword"];

  const partnerListData: PartnerListResponseType = await partnerList({
    perPage: 10,
    keyword: partnerKeyword,
  });

  const cardData: ListCardDataType = await cardList({
    page,
    perPage,
    keyword,
    partnerId,
    status,
    userStatus,
  });

  const data = cardData?.data ?? [];
  return (
    <>
      <Navbar title="Card" />

      <SectionWrapper>
        <CardPage
          {...{
            data,
            partnerList: partnerListData.data.data,
            partnerId,
            userStatus,
            status,
            orderType,
            startDate: dayjs().startOf("month").format("YYYY-MM-DD"),
            endDate: dayjs().endOf("month").format("YYYY-MM-DD"),
          }}
        />
      </SectionWrapper>
    </>
  );
};

export default Page;
