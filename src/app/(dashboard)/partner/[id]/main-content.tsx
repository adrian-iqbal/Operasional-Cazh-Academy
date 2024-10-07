import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Params } from './page';
import PartnerDetailBanking from './_components/banking';
import PartnerDetailCampaign from './_components/campaign';
import PartnerDetailCashier from './_components/cashier';
import PartnerDetailInfo from './_components/info';
import PartnerDetailProduct from './_components/product';
import PartnerDetailProductCategory from './_components/product-category';
import PartnerDetailStore from './_components/store';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Phone, MapPin, Envelope } from '@phosphor-icons/react/dist/ssr';
import { PartnerByIdResponseType, PartnerByIdType } from '@/types/partner';
import { getPartnerById } from '@/services';
import { Card, CardContent } from '@/components/ui/card';
import Particles from '@/components/magicui/particles';

const PartnerHeaderProfile = ({ partner }: { partner: PartnerByIdType }) => {
  return (
    <Card className="w-full mt-6 mb-12">
      <CardContent className="flex flex-col gap-2 justify-center items-center relative">
        <Avatar className="w-24 h-24 ring ring-primary mt-5">
          <AvatarFallback>{partner.name}</AvatarFallback>
          <AvatarImage src={partner.image} alt="partner" />
        </Avatar>
        <h1 className="font-semibold">{partner.name}</h1>

        <div className="flex gap-3 justify-evenly">
          <p className="text-sm text-muted-foreground flex gap-1 items-center">
            <Phone size={18} />
            {partner.phone}
          </p>
          <p className="text-sm text-muted-foreground flex gap-1 items-center">
            <MapPin size={18} />
            {partner.address}
          </p>
          <p className="text-sm text-muted-foreground flex gap-1 items-center">
            <Envelope size={18} />
            {partner.email}
          </p>
        </div>
        <Particles
          className="absolute inset-0"
          quantity={250}
          ease={100}
          refresh
        />
      </CardContent>
    </Card>
  );
};

const PartnerDetailContent = async ({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: { [key: string]: string | undefined };
}) => {
  const { id } = params;

  const partnerById: PartnerByIdResponseType = await getPartnerById(id);

  const tabs = [
    {
      key: 'infoPartner',
      label: 'Info Partner',
      tabContent: <PartnerDetailInfo {...{ id }} />,
    },
    {
      key: 'banking',
      label: 'Banking',
      tabContent: <PartnerDetailBanking {...{ id }} />,
    },
    {
      key: 'campaign',
      label: 'Campaign',
      tabContent: <PartnerDetailCampaign {...{ id }} />,
    },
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
    // { key: 'setting', label: 'Setting', tabContent: <PartnerDetailSetting {...{ id }} /> },
  ];

  return (
    <div>
      {/* <SectionHeader title="Partners" withSearch={false} /> */}

      <PartnerHeaderProfile {...{ partner: partnerById.data }} />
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
