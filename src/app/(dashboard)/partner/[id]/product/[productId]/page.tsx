import { SectionWrapper, Navbar } from "@/components/layouts";
import DetailProduct from "./detail-product";
import {
  partnerCategoryList,
  partnerDetailProduct,
  partnerProductVariantList,
  partnerStoreList,
} from "@/services";
import {
  PartnerProductByIdType,
  PartnerProductCategoryByIdType,
  PartnerProductVariant,
} from "@/types/partner";
interface ParamsType {
  productId: string;
  id: string;
}

const Page = async ({ params }: { params: ParamsType }) => {
  const detailProductData = (await partnerDetailProduct(
    params.id,
    params.productId
  )) as { message: string; data: PartnerProductByIdType };
  const categoryData = (await partnerCategoryList(params.id)) as {
    message: string;
    data: PartnerProductCategoryByIdType[];
  };
  const productVariantData = (await partnerProductVariantList(
    params.id,
    params.productId
  )) as {
    message: string;
    data: PartnerProductVariant[];
  };
  const storeData = await partnerStoreList(params.id);

  const stores = storeData?.data;
  const categories = categoryData?.data;
  const product = detailProductData?.data;
  const variants = productVariantData?.data;

  return (
    <>
      <Navbar title={"Product Detail"} />
      <SectionWrapper>
        <DetailProduct
          {...{ product, categories, stores, partnerId: params.id, variants }}
        />
      </SectionWrapper>
    </>
  );
};

export default Page;
