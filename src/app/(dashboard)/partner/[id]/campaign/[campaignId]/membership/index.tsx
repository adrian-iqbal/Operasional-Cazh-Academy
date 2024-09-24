import { PartnerCampaignDetailByIdResponseType } from '@/app/(dashboard)/partner/partner';
import { getPartnerCampaignDetailById } from '@/services';
import Membership from './_components/membership';

const PartnerCampaignMembership = async ({
  id,
  campaignId,
}: // searchParams,
{
  id: string;
  campaignId: string;
  // searchParams: { [key: string]: string | undefined };
}) => {
  const campaignData: PartnerCampaignDetailByIdResponseType | undefined =
    await getPartnerCampaignDetailById(id, campaignId);
  const data = campaignData?.data;

  return <Membership {...{ id, campaignId, data }} />;
};

export default PartnerCampaignMembership;
