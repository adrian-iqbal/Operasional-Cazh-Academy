import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VendorSetting from "./vendor";
import TransactionSetting from "./transaction";

const PartnerDetailPaymentSetting = ({ id }: { id: string }) => {
  const tabs = [
    {
      key: "vendor",
      label: "Vendor Setting",
      tabContent: <VendorSetting {...{ id }} />,
    },
    {
      key: "transaction",
      label: "Transaction Setting",
      tabContent: <TransactionSetting {...{ id }} />,
    },
  ];
  return (
    <div className="p-4">
      <Tabs defaultValue="vendor">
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
    </div>
  );
};

export default PartnerDetailPaymentSetting;
