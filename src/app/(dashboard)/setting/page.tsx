import { SectionWrapper, Navbar } from "@/components/layouts";
import Setting from "./setting";
import { info } from "@/services";
import { InfoResponseType } from "@/types/general";
export const dynamic = "force-dynamic";

const Page = async () => {
  const infoUserData = (await info()) as InfoResponseType;

  const infoUser = infoUserData.data;
  return (
    <>
      <Navbar title="Setting" />
      <SectionWrapper>
        <Setting {...{ info: infoUser }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
