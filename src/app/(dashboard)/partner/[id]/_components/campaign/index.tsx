import { getPartnerCampaignById } from '@/services';
import {
  PartnerCampaignByIdResponseType,
  PartnerCampaignByIdType,
} from '../../../partner';
import { Params } from '../../page';
import Campaign from './_components/campaign';

const PartnerDetailCampaign = async ({ id }: Params) => {
  const campaignData: PartnerCampaignByIdResponseType | undefined =
    await getPartnerCampaignById(id);
  const data: PartnerCampaignByIdType[] = campaignData?.data?.data || [];

  return <Campaign {...{ data, id }} />;
};

export default PartnerDetailCampaign;
