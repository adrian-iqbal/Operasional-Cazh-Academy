import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

import PartnerCampaignModal from '../../../_modal/partner-campaign-modal';
import { CampaignDetailParams } from '../page';
import ButtonEditCampaign from './button-edit-campaign';
import {
  PartnerCampaignByIdType,
  PartnerCampaignDetailByIdResponseType,
  PartnerDataType,
} from '@/app/(dashboard)/partner/partner';
import { getPartnerCampaignDetailById, partnerListOnly } from '@/services';

export default async function PartnerCampaignCampaign({
  id,
  campaignId,
}: CampaignDetailParams) {
  const campaignData: PartnerCampaignDetailByIdResponseType | undefined =
    await getPartnerCampaignDetailById(id, campaignId);
  const campaign: PartnerCampaignByIdType = campaignData?.data;

  const listPartnerOnlyData = await partnerListOnly({
    page: 1,
    perPage: 100000,
  });
  const partnerListData: PartnerDataType[] = listPartnerOnlyData?.data?.data;

  const datas = [
    {
      key: 'name',
      label: 'Name',
      value: campaign?.name,
    },
    {
      key: 'defaultWallet',
      label: 'Default Wallet',
      value:
        campaign?.CampaignWallets?.find(
          (data) => data.id === campaign?.defaultWallet,
        )?.name ?? '-',
    },
    {
      key: 'allowTopupPartner',
      label: 'Allow Topup Partner',
      value:
        campaign?.allowTopupPartners?.length === 0 ? (
          'All Partner'
        ) : (
          <div className="font-semibold">
            {campaign?.allowTopupPartners?.map((partner) => {
              const partnerData = partnerListData.find(
                (data: { id: string; name: string }) => data.id === partner,
              );
              return (
                <p key={partner}>
                  {partnerData?.name + ' - '}
                  <p className="font-normal mb-4">{partnerData?.email}</p>
                </p>
              );
            })}
          </div>
        ),
    },
    {
      key: 'allowRedeemPartner',
      label: 'Allow Redeem Partner',
      value:
        campaign?.allowRedeemPartners?.length === 0 ? (
          'All Partner'
        ) : (
          <div className="font-semibold">
            {campaign?.allowRedeemPartners?.map((partner) => {
              const partnerData = partnerListData.find(
                (data: { id: string; name: string }) => data.id === partner,
              );
              return (
                <p key={partner}>
                  {partnerData?.name + ' - '}
                  <p className="font-normal mb-4">{partnerData?.email}</p>
                </p>
              );
            })}
          </div>
        ),
    },
    {
      key: 'applicationMenu',
      label: 'Application Menu',
      value: (
        <div className="font-semibold">
          {!campaign?.menu?.filter((m) => m.status).length
            ? '-'
            : campaign?.menu?.map((menu) => {
                if (menu.status) {
                  return <p key={menu.label}>{menu.label}</p>;
                }
                return null;
              })}
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      value: (
        <Badge
          variant={campaign?.status === 'active' ? 'default' : 'destructive'}
        >
          {campaign?.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="p-4">
      <div className="flex flex-row space-x-4">
        {campaign?.image && (
          <div className="w-60 h-60 overflow-hidden">
            <Image
              src={campaign?.image}
              alt="Partner Image"
              width={100}
              height={100}
              layout="responsive"
            />
          </div>
        )}
        {campaign && (
          <div className="flex flex-col tablet:flex-row">
            <div className="flex flex-col text-sm">
              {datas.map((data) => {
                return (
                  <div
                    key={data.key}
                    className="grid grid-cols-3 border-b border-b-border pb-3 mb-3"
                  >
                    <span>{data?.label} :</span>
                    {typeof data?.value === 'string' ||
                    typeof data?.value === null ? (
                      <span className="font-semibold">
                        {data?.value || '-'}
                      </span>
                    ) : (
                      data?.value
                    )}
                  </div>
                );
              })}
            </div>
            <ButtonEditCampaign />
          </div>
        )}
      </div>
      <PartnerCampaignModal
        {...{ partnerId: id, campaignData: campaign, partnerListData }}
      />
    </div>
  );
}
