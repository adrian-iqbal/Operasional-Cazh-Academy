import { Navbar, SectionWrapper } from '@/components/layouts';
import { cardPinList } from '@/services/pin-service';
import CardPINTable from './data-table';

export default async function CardPINPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const keyword = (searchParams['keyword'] as string) || '';
  const perPage = Number(searchParams['perPage']);
  const page = Number(searchParams['page']);

  const { data } = await cardPinList(keyword, page, perPage);

  return (
    <>
      <Navbar title="Card PIN" />
      <SectionWrapper>
        <CardPINTable data={data?.data} totalData={data?.count} />
      </SectionWrapper>
    </>
  );
}
