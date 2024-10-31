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
      <div className="p-4">
        <PartnerStoreModal {...{ categoryStore, partnerId, storeData }} />
      </div>
      <div className="px-4">
        <PartnerStoreTable {...{ data }} />
      </div>
    </>
  );
}
