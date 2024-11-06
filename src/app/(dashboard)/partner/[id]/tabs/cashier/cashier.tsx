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
      <PartnerCashierModal {...{ partnerId, storeListData }} />
      <PartnerCashierTable {...{ data }} />
    </>
  );
};

export default Cashier;
