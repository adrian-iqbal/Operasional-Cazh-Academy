import { SectionWrapper, Navbar } from "@/components/layouts";
import TransactionPage from "./transaction";
import { SearchParamsType } from "@/types/general";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { transactionTypes } from "@/constants/transaction-types";

const Page = ({
  searchParams = {
    perPage: `10`,
    page: `1`,
  },
}: {
  searchParams: SearchParamsType;
}) => {
  const tabs = [
    {
      key: "all",
      label: "All",
      tabContent: (
        <TransactionPage
          {...{
            searchParams,
            type: "",
          }}
        />
      ),
    },
    ...transactionTypes.map((type) => ({
      key: type.value,
      label: type.label,
      tabContent: (
        <TransactionPage
          {...{
            searchParams,
            type: type.value,
          }}
        />
      ),
    })),
  ];

  return (
    <>
      <Navbar title="Transactions" />

      <SectionWrapper>
        <Tabs defaultValue="all">
          <TabsList>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.key} value={tab.key}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            <TabsContent key={tab.key} value={tab.key}>
              {tab.tabContent}
            </TabsContent>
          ))}
        </Tabs>
        {/* <TransactionPage {...{ data: transactions, paymentMethods }} /> */}
      </SectionWrapper>
    </>
  );
};

export default Page;
