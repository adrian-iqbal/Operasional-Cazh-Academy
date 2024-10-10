import { SectionWrapper, Navbar } from "@/components/layouts";
import SalesPage from "./sales";
import { userList } from "@/services";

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
  const salesData = await userList(perPage, page, keyword);

  const data = salesData?.data;
  return (
    <>
      <Navbar title="Sales Management" />
      <SectionWrapper>
        <SalesPage {...{ data }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
