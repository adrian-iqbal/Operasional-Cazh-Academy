import SectionWrapper from '@/components/layouts/section-wrapper';
import MainContent from './_components/main-content';

const EditPartnerPage = async ({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { [key: string]: string | undefined };
}) => {
  return (
    <SectionWrapper>
      <MainContent {...{ params, searchParams }}></MainContent>
    </SectionWrapper>
  );
};

export default EditPartnerPage;
