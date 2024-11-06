import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VendorSetting from "./vendor";
import TransactionSetting from "./transaction";
import { SearchParamsType } from "@/types/general";

const PartnerDetailPaymentSetting = ({
  id,
  searchParams = {
    perPage: `10`,
    page: `1`,
  },
}: {
  id: string;
  searchParams: SearchParamsType;
}) => {
  const tabs = [
    {
      key: "transaction",
      label: "Transaction Setting",
      tabContent: <TransactionSetting {...{ id, searchParams }} />,
    },
    {
      key: "vendor",
      label: "Vendor Setting",
      tabContent: <VendorSetting {...{ id }} />,
    },
  ];
  return (
    <>
      <Tabs defaultValue="transaction">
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
    </>
  );
};

export default PartnerDetailPaymentSetting;
