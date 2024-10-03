import PartnerDetailContent from './main-content';
import SectionWrapper from '@/components/layouts/section-wrapper';
import { Navbar } from '@/components/layouts';

export type Params = { id: string };

export default function PartnerDetailPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: { [key: string]: string | undefined };
}) {
  return (
    <>
      <Navbar title="Detail Partner" />
      <SectionWrapper>
        <PartnerDetailContent {...{ params, searchParams }} />
      </SectionWrapper>
    </>
  );
}
