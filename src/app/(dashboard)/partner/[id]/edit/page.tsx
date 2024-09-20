import SectionWrapper from '@/components/core/section-wrapper';
import MainContent from './_components/main-content';

const EditPartnerPage = async ({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { [key: string]: string | undefined };
}) => {
  return (
    <SectionWrapper isWithPagination={false}>
      <MainContent {...{ params, searchParams }}></MainContent>
    </SectionWrapper>
  );
};

export default EditPartnerPage;
