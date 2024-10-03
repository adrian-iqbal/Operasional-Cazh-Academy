import { CardType } from '@/types/card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/helpers';
import EditMaximumBalanceWalletModal from './edit-maximum-balance-wallet-modal';
import EditCardRfidModal from './edit-card-rfid-modal';
import TopupCardModal from './topup-card-modal';
import RedeemCardModal from './redeem-card-modal';
import BlockCardModal from './block-card-modal';

const CardDetail = ({ card }: { card: CardType }) => {
  const dataCard = [
    {
      key: 'cardNo',
      label: 'Card No',
      value: card.cardNo,
    },
    {
      key: 'rfid',
      label: 'RFID',
      value: (
        <>
          <p>
            {card.rfid ?? '-'} <EditCardRfidModal {...{ card }} />
          </p>
        </>
      ),
    },
    {
      key: 'identifyId',
      label: 'Identify ID',
      value: card.identifyId,
    },
    {
      key: 'type',
      label: 'Card Type',
      value: card.type,
    },
    {
      key: 'version',
      label: 'Version',
      value: card.version,
    },
    {
      key: 'cardPinDefault',
      label: 'Card Pin Default',
      value: card.cardPinDefault,
    },
    {
      key: 'lastChangePin',
      label: 'Last Change Pin',
      value: card.lastChangePin,
    },
  ];

  const dataCampaign = [
    {
      key: 'batch',
      label: 'Batch',
      value: card.data.MembershipBatch.name,
    },
    {
      key: 'campaign',
      label: 'Campaign',
      value: (
        <div className="flex laptop:flex-row gap-2 flex-col">
          <p>{card.data.Campaign.name}</p>
          <Badge
            variant={
              card.data.Campaign.status == 'active' ? 'default' : 'destructive'
            }
          >
            {card.data.Campaign.status}
          </Badge>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Campaign Status',
      value: (
        <Badge variant={card.status == 'active' ? 'default' : 'destructive'}>
          {card.status}
        </Badge>
      ),
    },
  ];

  const userData = [
    {
      key: 'name',
      label: 'Name',
      value: card.user?.name ?? '-',
    },
    {
      key: 'email',
      label: 'Email',
      value: card.user?.email ?? '-',
    },
    {
      key: 'phone',
      label: 'Phone',
      value: card.user?.phoneNumber ?? '-',
    },
  ];

  const customerData = [
    {
      key: 'name',
      label: 'Name',
      value: card.customer?.name ?? '-',
    },
    {
      key: 'email',
      label: 'Email',
      value: card.customer?.email ?? '-',
    },
    {
      key: 'phone',
      label: 'Phone',
      value: card.customer?.phoneNumber ?? '-',
    },
  ];

  return (
    <>
      <div className="flex flex-wrap">
        <div className="p-2 laptop:w-1/3 w-full">
          <Card className="h-full">
            <CardContent className="flex flex-col  pt-5 justify-center items-center h-full w-full gap-2">
              <Image
                className="rounded-xl"
                src={card.data.Campaign.image}
                height={800}
                width={800}
                alt={card.cardNo}
              />
              <div className="actions flex gap-2">
                <BlockCardModal
                  {...{ cardNo: card.cardNo, block: Boolean(!card.blockedBy) }}
                />
                <RedeemCardModal {...{ card }} />
                <TopupCardModal {...{ card }} />
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="p-2 laptop:w-2/3 w-full">
          <Card className="h-full">
            <CardHeader className="pb-1">
              <CardTitle>Card</CardTitle>
              <CardDescription>{card.cardNo}</CardDescription>
            </CardHeader>
            <Separator className="mb-5" />

            <CardContent>
              {dataCard.map((item, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-500 laptop:text-base text-sm">
                    {item.label}
                  </span>
                  <span className="font-semibold laptop:text-base text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex flex-wrap">
        <div className="p-2 laptop:w-1/2 w-full">
          <Card className="h-full">
            <CardHeader className="pb-1">
              <CardTitle>Campaign</CardTitle>
              <CardDescription>Detail Campaign</CardDescription>
            </CardHeader>
            <Separator className="mb-5" />

            <CardContent className="flex flex-col gap-2">
              {dataCampaign.map((item, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-500 laptop:text-base text-sm">
                    {item.label}
                  </span>
                  <span className="font-semibold laptop:text-base text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </CardContent>

            <Separator />

            <CardHeader className="py-2">
              <CardTitle>
                {card.data.Wallets.length > 1 ? 'Wallets' : 'Wallet'}
              </CardTitle>
              <CardDescription>
                Detail {card.data.Wallets.length > 1 ? 'Wallets' : 'Wallet'}
              </CardDescription>
            </CardHeader>
            <Separator className="mb-5" />

            <CardContent className="flex flex-col gap-2">
              {card.data.Wallets.map((wallet, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-500">
                    {wallet.CampaignWallet.name}
                  </span>
                  <div className="flex laptop:flex-row flex-col gap-2">
                    <span className="font-semibold laptop:text-base text-sm">
                      {wallet.CampaignWallet.isSuffixUnit
                        ? `${formatCurrency(Number(wallet.balance))} ${
                            wallet.CampaignWallet.unit
                          }`
                        : `${wallet.CampaignWallet.unit} ${formatCurrency(
                            Number(wallet.balance),
                          )}`}
                    </span>
                    <EditMaximumBalanceWalletModal {...{ wallet }} />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="p-2 laptop:w-1/2 w-full">
          <Card className="h-full">
            <CardHeader className="pb-1">
              <CardTitle>User</CardTitle>
              <CardDescription>Detail User</CardDescription>
            </CardHeader>
            <Separator className="mb-5" />

            <CardContent className="flex flex-col gap-2">
              {userData.map((item, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-500 laptop:text-base text-sm">
                    {item.label}
                  </span>
                  <span className="font-semibold laptop:text-base text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </CardContent>

            <Separator />

            <CardHeader className="py-2">
              <CardTitle>Customer</CardTitle>
              <CardDescription>Detail Customer</CardDescription>
            </CardHeader>
            <Separator className="mb-5" />

            <CardContent className="flex flex-col gap-2">
              {customerData.map((item, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-500 laptop:text-base text-sm">
                    {item.label}
                  </span>
                  <span className="font-semibold laptop:text-base text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default CardDetail;
