import { SectionWrapper, Navbar } from "@/components/layouts";
import OTPPage from "./otp";
import { otpList } from "@/services";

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
  const otpData = await otpList(perPage, page, keyword);

  const otp = otpData.data;
  return (
    <>
      <Navbar title="OTP" />

      <SectionWrapper>
        <OTPPage {...{ data: otp, keyword }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
