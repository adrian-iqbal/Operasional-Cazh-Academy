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
      <PartnerCampaignModal {...{ partnerId: id }} />
      <PartnerCampaignTable {...{ data, id }} />
    </>
  );
};

export default Campaign;
