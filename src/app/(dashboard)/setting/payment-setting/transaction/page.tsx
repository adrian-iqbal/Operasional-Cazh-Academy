import { SectionWrapper, Navbar } from "@/components/layouts";
import TransactionPage from "./transaction";
import { paymentMethodList, transactionList } from "@/services";
import { SearchParamsType } from "@/types/general";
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
  const transactionData = await transactionList(perPage, page, keyword, type);
  const paymentMethodData = await paymentMethodList();
  const paymentMethods = paymentMethodData?.data;
  const transactions = transactionData?.data;
  return (
    <>
      <Navbar title="Transactions" />

      <SectionWrapper>
        <TransactionPage {...{ data: transactions, paymentMethods }} />
      </SectionWrapper>
    </>
  );
};

export default Page;
