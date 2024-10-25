import { SectionWrapper, Navbar } from "@/components/layouts";
import UserPage from "./user";
import {
  partnerListOnly,
  partnerStoreList,
  permissionList,
  userDetail,
  userList,
} from "@/services";
import { SearchParamsType } from "@/types/general";

const Page = async ({
  searchParams = {
    perPage: "10",
    page: "1",
  },
}: {
  searchParams: SearchParamsType;
}) => {
  const selectedUser = searchParams.selectedUser ?? null;
  const perPage = Number(searchParams.perPage);
  const page = Number(searchParams.page);
  const keyword = searchParams.keyword ?? "";
  const partnerId = searchParams.allowedPartner ?? null;

  const userDetailData = selectedUser ? await userDetail(selectedUser) : null;
  const permissionData = await permissionList();
  const partners = await partnerListOnly({ page: 1, perPage: 100000 });
  const userData = await userList(perPage, page, keyword);
  const partnerStore = partnerId ? await partnerStoreList(partnerId) : null;
  const user = userDetailData?.data;
  const stores = partnerStore?.data;
  const permissions = permissionData?.data;
  const data = userData?.data;
  return (
    <>
      <Navbar title="User Management" />
      <SectionWrapper>
        <UserPage {...{ data, partners, stores, user, permissions }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
