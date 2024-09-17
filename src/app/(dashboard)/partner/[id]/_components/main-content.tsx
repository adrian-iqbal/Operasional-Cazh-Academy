import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Params } from '../page';
import PartnerDetailBanking from './banking';
// import PartnerDetailCampaign from './campaign'
import PartnerDetailCashier from './cashier';
import PartnerDetailInfo from './info';
import PartnerDetailProduct from './product';
import PartnerDetailProductCategory from './product-category';
import PartnerDetailStore from './store';
import SectionHeader from '@/components/core/section-header';

const PartnerDetailContent = ({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: { [key: string]: string | undefined };
}) => {
  const { id } = params;
  const tabs = [
    {
      key: 'infoPartner',
      label: 'Info Partner',
      tabContent: <PartnerDetailInfo {...{ id, searchParams }} />,
    },
    {
      key: 'banking',
      label: 'Banking',
      tabContent: <PartnerDetailBanking {...{ id }} />,
    },
    // { key: 'campaign', label: 'Campaign', tabContent: <PartnerDetailCampaign {...{ id }} /> },
    // { key: 'store', label: 'Store', tabContent: <PartnerDetailStore {...{ id, searchParams }} /> },
    {
      key: 'cashier',
      label: 'Cashier',
      tabContent: <PartnerDetailCashier {...{ id }} />,
    },
    {
      key: 'store',
      label: 'Store',
      tabContent: <PartnerDetailStore {...{ id, searchParams }} />,
    },
    // { key: 'cashier', label: 'Cashier', tabContent: <PartnerDetailCashier {...{ id }} /> },
    // { key: 'productCategory', label: 'Product Category', tabContent: <PartnerDetailProductCategory {...{ id }} /> },
    {
      key: 'productCategory',
      label: 'Product Category',
      tabContent: <PartnerDetailProductCategory {...{ id }} />,
    },
    {
      key: 'product',
      label: 'Product',
      tabContent: <PartnerDetailProduct {...{ id }} />,
    },
    // { key: 'product', label: 'Product', tabContent: <PartnerDetailProduct {...{ id }} /> },
    // { key: 'setting', label: 'Setting', tabContent: <PartnerDetailSetting {...{ id }} /> },
  ];

  return (
    <div>
      <SectionHeader title="Partners" withSearch={false} />
      <div className="bg-background rounded-xl shadow">
        <Tabs defaultValue="infoPartner">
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
    </div>
  );
};

export default PartnerDetailContent;
