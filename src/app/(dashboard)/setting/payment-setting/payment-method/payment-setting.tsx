import { Tabs, TabsList, TabsContent, TabsTrigger } from '@/components/ui/tabs';
import TopupCazhpoin from './tabs/topup-cazhpoin';
import TopupCard from './tabs/topup-card';
import WithdrawCard from './tabs/withdraw-card';
import ExtendPacket from './tabs/extend-packet';
import Packets from './tabs/packets';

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
      tabContent: <WithdrawCard />,
    },
    {
      key: 'extendPacket',
      label: 'Perpanjang Paket',
      tabContent: <ExtendPacket />,
    },
    {
      key: 'packets',
      label: 'Pembelian Paket',
      tabContent: <Packets />,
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
