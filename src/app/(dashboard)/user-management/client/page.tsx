import { SectionWrapper, Navbar } from "@/components/layouts";
import ClientPage from "./client";
import { clientList } from "@/services";
export const dynamic = "force-dynamic";

const Page = async () => {
  const clientData = await clientList();
  const data = clientData?.data;
  return (
    <>
      <Navbar title="Client Management" />
      <SectionWrapper>
        <ClientPage {...{ data }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
