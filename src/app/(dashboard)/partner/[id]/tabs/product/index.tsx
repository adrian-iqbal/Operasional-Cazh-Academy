import {
  getPartnerProductListById,
  getPartnerProductCategoryListById,
  partnerStoreList,
} from "@/services";
import PartnerProductTable from "./data-table";
import {
  PartnerProductByIdType,
  PartnerProductCategoryByIdType,
  PartnerStoreType,
} from "@/types/partner";
import PartnerProductModal from "../../components/partner-product-modal";

const PartnerDetailProduct = async ({ id }: { id: string }) => {
  const partnerStoreData = await partnerStoreList(id);
  const storeData: PartnerStoreType[] = partnerStoreData?.data;
  const partnerProductCategoryData = await getPartnerProductCategoryListById(
    id
  );
  const productCategoryData: PartnerProductCategoryByIdType[] =
    partnerProductCategoryData?.data;
  const partnerProductData = await getPartnerProductListById(id);
  const data = partnerProductData?.data as PartnerProductByIdType[];
  return (
    <>
      <div className="p-4">
        <PartnerProductModal
          {...{ partnerId: id, productCategoryData, storeData }}
        />
      </div>
      <div className="px-4">
        <PartnerProductTable {...{ data, partnerId: id }} />
      </div>
    </>
  );
};

export default PartnerDetailProduct;
