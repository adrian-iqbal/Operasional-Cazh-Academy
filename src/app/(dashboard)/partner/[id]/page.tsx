import PartnerDetailContent from './main-content';
import SectionWrapper from '@/components/layouts/section-wrapper';

export type Params = { id: string };

export default function PartnerDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: { [key: string]: string | undefined };
}) {
  return (
    <SectionWrapper>
      <PartnerDetailContent {...{ params, searchParams }} />
    </SectionWrapper>
  );
}
