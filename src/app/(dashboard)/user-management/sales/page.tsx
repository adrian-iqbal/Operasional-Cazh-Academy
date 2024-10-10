import { SectionWrapper, Navbar } from "@/components/layouts";
import SalesPage from "./sales";
import { permissionList, userList } from "@/services";
import AddSalesModal from "./add-sales-modal";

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

  const permissionsData = await permissionList();

  const permissions = permissionsData?.data;

  const data = salesData?.data;
  return (
    <>
      <Navbar title="Sales Management" />
      <SectionWrapper>
        <SalesPage {...{ data, permissions }} />
        <AddSalesModal {...{ permissions }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
