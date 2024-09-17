import { getPartnerProductListById } from '@/services';
import PartnerProductTable from './product-table';
import { PartnerProductByIdType } from '../../../partner';

const PartnerDetailProduct = async ({ id }: { id: string }) => {
  const partnerProductCategoryData = await getPartnerProductListById(id);
  const data = partnerProductCategoryData?.data as PartnerProductByIdType[];
  return (
    <>
      <div className="p-4"></div>
      <PartnerProductTable {...{ data }} />
    </>
  );
};

export default PartnerDetailProduct;
