"use client";

import { PartnerCampaignByIdType } from "@/types/partner";
import PartnerCampaignModal from "../../components/partner-campaign-modal";
import PartnerCampaignTable from "./data-table";

const Campaign = ({
  data,
  id,
}: {
  data: PartnerCampaignByIdType[];
  id: string;
}) => {
  return (
    <>
      <div className="p-4">
        <PartnerCampaignModal {...{ partnerId: id }} />
      </div>
      <div className="px-4">
        <PartnerCampaignTable {...{ data, id }} />
      </div>
    </>
  );
};

export default Campaign;
