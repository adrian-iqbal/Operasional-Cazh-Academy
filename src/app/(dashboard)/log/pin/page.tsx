import { SectionWrapper, Navbar } from "@/components/layouts";
import PinPage from "./pin";
import { pinList } from "@/services";
import { SearchParamsType } from "@/types/general";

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
  const pinData = await pinList(perPage, page, keyword);

  const pin = pinData.data;
  return (
    <>
      <Navbar title="PIN" />
      <SectionWrapper>
        <PinPage {...{ data: pin }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
