"use client";

import { useCurrentParams } from "@/hooks";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  const { currentParams, replace } = useCurrentParams();

  const setIsVisible = (v: boolean, id?: string) => {
    if (v) {
      if (id) {
        currentParams.set("selectedStore", id);
      } else {
        currentParams.set("isAddStore", "true");
      }
    } else {
      if (currentParams.has("selectedStore")) {
        currentParams.delete("selectedStore");
      }
      if (currentParams.has("isAddStore")) {
        currentParams.delete("isAddStore");
      }
    }
    replace();
    router.refresh();
  };

  const onItemClick = (item: { id: string }) => {
    setIsVisible(true, item.id);
  };

  return (
    <>
      <div className="p-4">
        <PartnerStoreModal {...{ categoryStore, partnerId, storeData }} />
      </div>
      <div className="px-4">
        <PartnerStoreTable {...{ data, onItemClick }} />
      </div>
    </>
  );
}
