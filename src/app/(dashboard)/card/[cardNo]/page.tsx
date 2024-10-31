import { SectionWrapper } from "@/components/layouts";
import { Navbar } from "@/components/layouts";
import CardDetail from "./card-detail";
import { getCardByNumber, listTransaction } from "@/services";
import TransactionTable from "./transaction-data-table";
import dayjs from "dayjs";
import { SearchParamsType } from "@/types/general";

const Page = async ({
  params,
  searchParams = {
    perPage: `10`,
    page: `1`,
  },
}: {
  params: { cardNo: string };
  searchParams: SearchParamsType;
}) => {
  const startDate =
    searchParams.from || dayjs().startOf("month").format("YYYY-MM-DD");
  const endDate =
    searchParams.to || dayjs().endOf("month").format("YYYY-MM-DD");
  const cardData = await getCardByNumber(params.cardNo);
  const card = cardData?.data;

  let transactionData = {
    data: { transactions: [] },
    count: 0,
  };

  let error;
  try {
    transactionData = await listTransaction(card.relation, startDate, endDate);
  } catch (error) {
    error = error;
  }

  const transaction = transactionData?.data?.transactions;
  return (
    <>
      <Navbar title="Card Detail" />
      <SectionWrapper>
        <CardDetail {...{ card }} />

        <div className="p-2">
          <TransactionTable {...{ data: transaction, error }} />
        </div>
      </SectionWrapper>
    </>
  );
};

export default Page;
