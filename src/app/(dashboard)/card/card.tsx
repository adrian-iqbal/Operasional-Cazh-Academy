'use client';
import { Navbar } from '@/components/layouts';
import CardTable from './data-table';
import { CardDataType } from '@/types/card';

const CardPage = async ({ data }: { data: CardDataType }) => {
  return (
    <>
      <Navbar title="Card" />
      <div className="mt-4">
        <CardTable {...{ data }} />
      </div>
    </>
  );
};

export default CardPage;
