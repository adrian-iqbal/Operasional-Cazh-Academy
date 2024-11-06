"use client";
import React, { useState } from "react";
import PartnerProductCategoryTable from "./data-table";
import PartnerProductCategoryModal from "../../components/partner-category-modal";
import { PartnerProductCategoryByIdType } from "@/types/partner";

type Props = {
  data: PartnerProductCategoryByIdType[];
  partnerId: string;
};

const ProductCategory = ({ data, partnerId }: Props) => {
  const [item, setItem] = useState<PartnerProductCategoryByIdType>();

  const onClick = (i: PartnerProductCategoryByIdType) => {
    setItem(i);
  };

  return (
    <div>
      <PartnerProductCategoryModal
        {...{ partnerId, detailProductCategory: item }}
      />
      <PartnerProductCategoryTable {...{ data, onClick }} />
    </div>
  );
};

export default ProductCategory;
