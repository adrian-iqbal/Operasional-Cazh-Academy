"use client";

import { DataTable } from "@/components/templates";
import { EmptyState } from "@/components/templates";
import useColumns from "./columns";
import { PartnerProductVariant } from "@/types/partner";
import { useCurrentParams } from "@/hooks";

const ListEmptyComponent = () => {
  return (
    <EmptyState
      title="You do not have any Variant data"
      description="Please add Variant data first"
    />
  );
};

interface ProductVariantTableProps {
  data: PartnerProductVariant[];
  partnerId: string;
}

const ProductVariantTable = ({ data, partnerId }: ProductVariantTableProps) => {
  const { columns } = useColumns(partnerId);
  const { currentParams, replace } = useCurrentParams();
  if (!data) return null;

  return (
    <DataTable<PartnerProductVariant>
      {...{
        data,
        columns,
        ListEmptyComponent,
        totalData: data.length,
      }}
      actions={["pagination", "add", "import"]}
      actionsData={{
        add: () => {
          currentParams.set("isAddVariant", "true");
          replace();
        },

        import: () => {
          currentParams.set("isImportVariant", "true");
          replace();
        },
      }}
    />
  );
};

export default ProductVariantTable;
