import PartnerDetailContent from './_components/main-content';
import SectionWrapper from '@/components/core/section-wrapper';

export type Params = { id: string };

export default function PartnerDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: { [key: string]: string | undefined };
}) {
  return (
    <SectionWrapper isWithPagination={false}>
      <PartnerDetailContent {...{ params, searchParams }} />
    </SectionWrapper>
  );
}
