import { SectionWrapper } from '@/components/layouts';
import { Navbar } from '@/components/layouts';
import CardDetail from './card-detail';
import { getCardByNumber, listTransaction } from '@/services';
import TransactionTable from './transaction-data-table';
import dayjs from 'dayjs';

const Page = async ({ params }: { params: { cardNo: string } }) => {
  const cardData = await getCardByNumber(params.cardNo);
  const card = cardData?.data;

  const transactionData = await listTransaction(
    card.relation,
    dayjs().startOf('month').format('YYYY-MM-DD'),
    dayjs().endOf('month').format('YYYY-MM-DD'),
  );

  const transaction = transactionData?.data?.transactions;
  return (
    <>
      <Navbar title="Card Detail" />
      <SectionWrapper>
        <CardDetail {...{ card }} />

        <div className="p-2">
          <TransactionTable {...{ data: transaction }} />
        </div>
      </SectionWrapper>
    </>
  );
};

export default Page;
