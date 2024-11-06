import { SectionWrapper, Navbar } from "@/components/layouts";
import MainContent from "./main-content";

const AddPartnerPage = async () => {
  return (
    <>
      <Navbar title="Add Partner" />
      <SectionWrapper>
        <MainContent />
      </SectionWrapper>
    </>
  );
};

export default AddPartnerPage;
