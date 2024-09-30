import SectionWrapper from '@/components/layouts/section-wrapper';
import MainContent from './main-content';

const Page = ({ params }: { params: { id: string; campaignId: string } }) => {
  return (
    <SectionWrapper>
      <MainContent {...{ params }} />
    </SectionWrapper>
  );
};

export default Page;
