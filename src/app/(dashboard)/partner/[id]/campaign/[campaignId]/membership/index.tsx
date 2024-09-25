import { PartnerCampaignDetailByIdResponseType } from '@/types/partner';
import { getPartnerCampaignDetailById } from '@/services';
import Membership from './membership';

const PartnerCampaignMembership = async ({
  id,
  campaignId,
}: // searchParams,
{
  id: string;
  campaignId: string;
  // searchParams: { [key: string]: string | undefined };
}) => {
  const campaignData: PartnerCampaignDetailByIdResponseType =
    await getPartnerCampaignDetailById(id, campaignId);
  const data = campaignData?.data;

  return <Membership {...{ id, campaignId, data }} />;
};

export default PartnerCampaignMembership;
