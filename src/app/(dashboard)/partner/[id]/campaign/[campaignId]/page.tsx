import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import PartnerCampaignInfo from "./info";
import PartnerCampaignMembership from "./membership";
import PartnerCampaignWallet from "./wallet";
import { SectionWrapper, Navbar } from "@/components/layouts";

export type CampaignDetailParams = {
  id: string;
  campaignId: string;
};

const PartnerCampaignPage = ({ params }: { params: CampaignDetailParams }) => {
  const tabs = [
    {
      key: "infoCampaign",
      label: "Info Campaign",
      tabContent: <PartnerCampaignInfo {...params} />,
    },
    {
      key: "membership",
      label: "Membership",
      tabContent: <PartnerCampaignMembership {...params} />,
    },
    {
      key: "wallet",
      label: "Wallet",
      tabContent: <PartnerCampaignWallet {...params} />,
    },
  ];
  return (
    <>
      <Navbar title="Detail Campaign" />
      <SectionWrapper>
        {/* <SectionHeader title="Detail Campaign" withSearch={false} /> */}
        <div className="bg-background rounded-xl">
          <Tabs defaultValue="infoCampaign">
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
      </SectionWrapper>
    </>
  );
};

export default PartnerCampaignPage;
