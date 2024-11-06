"use client";

import PartnerStoreModal from "../../components/partner-store-modal";
import PartnerStoreTable from "./data-table";
import { PartnerCategoryStoreType, PartnerStoreType } from "@/types/partner";

export default function Store({
  partnerId,
  data,
  storeData,
  categoryStore,
}: {
  partnerId: string;
  data: PartnerStoreType[];
  storeData: PartnerStoreType;
  categoryStore: PartnerCategoryStoreType[];
}) {
  return (
    <>
      <PartnerStoreModal {...{ categoryStore, partnerId, storeData }} />
      <PartnerStoreTable {...{ data }} />
    </>
  );
}
