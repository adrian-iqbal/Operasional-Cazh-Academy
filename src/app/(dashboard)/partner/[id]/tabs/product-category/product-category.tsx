"use client";
import React, { useState } from "react";
import PartnerProductCategoryTable from "./data-table";
import { useCurrentParams } from "@/hooks";
import { useRouter } from "next/navigation";
import PartnerProductCategoryModal from "../../components/partner-category-modal";
import { PartnerProductCategoryByIdType } from "@/types/partner";

type Props = {
  data: PartnerProductCategoryByIdType[];
  partnerId: string;
};

const ProductCategory = ({ data, partnerId }: Props) => {
  const router = useRouter();
  const { currentParams, replace } = useCurrentParams();

  const [item, setItem] = useState<PartnerProductCategoryByIdType>();

  const setIsVisible = (v: boolean, id?: string) => {
    if (v) {
      if (id) {
        currentParams.set("selectedProductCategory", id);
      } else {
        currentParams.set("isAddProductCategory", "true");
      }
    } else {
      if (currentParams.has("selectedProductCategory")) {
        currentParams.delete("selectedProductCategory");
      }
      if (currentParams.has("isAddProductCategory")) {
        currentParams.delete("isAddProductCategory");
      }
    }
    replace();
    router.refresh();
  };

  const onItemClick = (i: PartnerProductCategoryByIdType) => {
    setItem(i);
    setIsVisible(true, i.id);
  };

  return (
    <div>
      <div className="p-4">
        <PartnerProductCategoryModal
          {...{ partnerId, detailProductCategory: item }}
        />
      </div>
      <div className="px-4">
        <PartnerProductCategoryTable {...{ data, onItemClick }} />
      </div>
    </div>
  );
};

export default ProductCategory;
