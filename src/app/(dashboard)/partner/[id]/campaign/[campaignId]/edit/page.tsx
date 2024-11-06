import { SectionWrapper, Navbar } from "@/components/layouts";
import MainContent from "./main-content";

const Page = ({ params }: { params: { id: string; campaignId: string } }) => {
  return (
    <>
      <Navbar title="Edit Campaign" />
      <SectionWrapper>
        <MainContent {...{ params }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
