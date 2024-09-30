'use client';
import SectionHeader from '@/components/core/section-header';
import CardTable from './data-table';
import { CardDataType } from '@/types/card';

const CardPage = async ({ data }: { data: CardDataType }) => {
  return (
    <>
      <SectionHeader title="Card" withSearch={false} />
      <div className="mt-4">
        <CardTable {...{ data }} />
      </div>
    </>
  );
};

export default CardPage;
