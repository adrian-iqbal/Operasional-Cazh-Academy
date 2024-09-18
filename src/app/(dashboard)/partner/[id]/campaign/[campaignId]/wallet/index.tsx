import { PartnerCampaignDetailByIdResponseType } from '@/app/(dashboard)/partner/partner';
import { getPartnerCampaignDetailById } from '@/services';
import Wallet from './_components/wallet';

const PartnerCampaignWallet = async ({
  id,
  campaignId,
}: {
  id: string;
  campaignId: string;
}) => {
  const campaignData: PartnerCampaignDetailByIdResponseType | undefined =
    await getPartnerCampaignDetailById(id, campaignId);
  const data = campaignData?.data;

  return <Wallet {...{ id, campaignId, data }} />;
};

export default PartnerCampaignWallet;
