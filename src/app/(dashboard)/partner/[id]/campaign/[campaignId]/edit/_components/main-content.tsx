import SectionHeader from '@/components/core/section-header';
import EditCampaignForm from './edit-campaign-form';
import {
  PartnerCampaignDetailByIdResponseType,
  PartnerDataType,
} from '@/app/(dashboard)/partner/partner';
import { getPartnerCampaignDetailById, partnerListOnly } from '@/services';

const MainContent = async ({
  params,
}: {
  params: { id: string; campaignId: string };
}) => {
  const { id, campaignId } = params;
  const campaign: PartnerCampaignDetailByIdResponseType =
    await getPartnerCampaignDetailById(id, campaignId);
  const campaignData = campaign?.data;

  const listPartnerOnlyData = await partnerListOnly({
    page: 1,
    perPage: 100000,
  });
  const partnerListData: PartnerDataType[] = listPartnerOnlyData?.data?.data;
  return (
    <>
      <SectionHeader title="Edit Campaign" withSearch={false} />
      <EditCampaignForm
        {...{ campaignData, partnerListData, partnerId: params.id }}
      />
    </>
  );
};

export default MainContent;
