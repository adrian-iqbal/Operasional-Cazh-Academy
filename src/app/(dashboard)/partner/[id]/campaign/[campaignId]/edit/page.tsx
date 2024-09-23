import SectionWrapper from '@/components/core/section-wrapper';
import MainContent from './_components/main-content';

const Page = ({ params }: { params: { id: string; campaignId: string } }) => {
  return (
    <SectionWrapper>
      <MainContent {...{ params }} />
    </SectionWrapper>
  );
};

export default Page;
