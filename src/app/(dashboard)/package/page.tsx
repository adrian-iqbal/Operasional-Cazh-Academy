import { SectionWrapper, Navbar } from "@/components/layouts";
import { packageList } from "@/services";
import PackageTable from "./data-table";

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

  const { data } = await packageList(perPage, page, keyword);

  return (
    <>
      <Navbar title="Package" />
      <SectionWrapper>
        <PackageTable data={data} />
      </SectionWrapper>
    </>
  );
};

export default Page;
