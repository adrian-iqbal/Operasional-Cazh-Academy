import { getPartnerProductCategoryListById } from '@/services';
import ProductCategory from './product-category';

const PartnerDetailProductCategory = async ({ id }: { id: string }) => {
  const partnerProductCategoryData = await getPartnerProductCategoryListById(
    id,
  );
  const data = partnerProductCategoryData?.data;

  return <ProductCategory {...{ data, partnerId: id }} />;
};

export default PartnerDetailProductCategory;
