import { SectionWrapper, Navbar } from "@/components/layouts";
import TransactionTable from "./data-table";
import { SearchParamsType } from "@/types/general";
import { partnerListTransactionList, paymentMethodList } from "@/services";
import { TransactionType } from "@/types/payment-setting";

const Page = async ({
  searchParams = {
    perPage: `10`,
    page: `1`,
  },
}: {
  searchParams: SearchParamsType;
}) => {
  const perPage = Number(searchParams.perPage || "10");
  const page = Number(searchParams.page || "1");
  const keyword = searchParams.keyword || "";
  const type = searchParams.type || "";
  const transactionData = (await partnerListTransactionList(
    perPage,
    page,
    keyword,
    type
  )) as {
    data: {
      data: TransactionType[];
      count: number;
    };
    message: string;
  };

  const paymentMethodData = await paymentMethodList();
  const paymentMethods = paymentMethodData?.data;
  const transactions = transactionData?.data;
  return (
    <>
      <Navbar title="Partner Transaction" />
      <SectionWrapper>
        <TransactionTable {...{ data: transactions, paymentMethods }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
