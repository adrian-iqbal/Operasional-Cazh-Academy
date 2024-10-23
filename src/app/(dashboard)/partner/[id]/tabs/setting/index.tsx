import {
  getPartnerCampaignById,
  partnerSettingDetail,
  partnerStoreList,
} from "@/services";
import SettingPage from "./setting";

const PartnerDetailSetting = async ({ id }: { id: string }) => {
  const { data: setting } = await partnerSettingDetail(id);
  const { data: cazhboxs } = await partnerStoreList(id);
  const {
    data: { data: campaigns },
  } = await getPartnerCampaignById(id);

  setting.collectionStore = cazhboxs;
  setting.campaignCustomer = campaigns;
  setting.campaignBilling = campaigns;
  return (
    <div className="p-4">
      <SettingPage {...{ setting, partnerId: id }} />
    </div>
  );
};

export default PartnerDetailSetting;
