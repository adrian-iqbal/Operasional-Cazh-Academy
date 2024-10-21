"use client";
import React from "react";

import PartnerCashierModal from "../../components/partner-cashier-modal";
import PartnerCashierTable from "./data-table";
import { PartnerCashierByIdType, PartnerStoreType } from "@/types/partner";

type Props = {
  partnerId: string;
  data: PartnerCashierByIdType[];
  storeListData: PartnerStoreType[];
};

const Cashier = ({ data, storeListData, partnerId }: Props) => {
  return (
    <>
      <div className="p-4">
        <PartnerCashierModal {...{ partnerId, storeListData }} />
      </div>
      <div className="px-4">
        <PartnerCashierTable {...{ data }} />
      </div>
    </>
  );
};

export default Cashier;
