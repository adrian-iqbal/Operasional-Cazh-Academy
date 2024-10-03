import { Tabs, TabsList, TabsContent, TabsTrigger } from '@/components/ui/tabs';
import TopupCazhpoin from './tabs/topup-cazhpoin';
import TopupCard from './tabs/topup-card';

const PaymentSetting = () => {
  const tabs = [
    {
      key: 'topupCazhpoin',
      label: 'Topup Cazhpoin',
      tabContent: <TopupCazhpoin />,
    },
    {
      key: 'topupCard',
      label: 'Topup Kartu',
      tabContent: <TopupCard />,
    },
    {
      key: 'withdrawCard',
      label: 'Withdraw Kartu',
      tabContent: '',
    },
    {
      key: 'extendPacket',
      label: 'Perpanjang Paket',
      tabContent: '',
    },
    {
      key: 'packets',
      label: 'Pembelian Paket',
      tabContent: '',
    },
  ];
  return (
    <div className="bg-background rounded-xl shadow">
      <Tabs defaultValue="topupCazhpoin">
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

export default PaymentSetting;
