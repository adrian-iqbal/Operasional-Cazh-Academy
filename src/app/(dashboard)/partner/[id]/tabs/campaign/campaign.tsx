"use client";

import { PartnerCampaignByIdType } from "@/types/partner";
import PartnerCampaignModal from "../../components/partner-campaign-modal";
import PartnerCampaignTable from "./data-table";
import { Button } from "@/components/ui/button";
import { useCurrentParams } from "@/hooks";

const Campaign = ({
  data,
  id,
}: {
  data: PartnerCampaignByIdType[];
  id: string;
}) => {
  const { currentParams, replace } = useCurrentParams();
  const onAddCampaign = () => {
    currentParams.set("isAddCampaign", "true");
    replace();
  };
  return (
    <>
      <div className="p-4">
        <Button onClick={onAddCampaign}>Add Campaign</Button>
        <PartnerCampaignModal {...{ partnerId: id }} />
      </div>
      <div className="px-4">
        <PartnerCampaignTable {...{ data }} />
      </div>
    </>
  );
};

export default Campaign;
