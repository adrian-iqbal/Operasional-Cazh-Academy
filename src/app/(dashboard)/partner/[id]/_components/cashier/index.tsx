import Cashier from './_components/cashier';
import { getPartnerCashierListById, partnerStoreList } from '@/services';

const PartnerDetailCashier = async ({ id }: { id: string }) => {
  const partnerCashierData = await getPartnerCashierListById(id);
  const data = partnerCashierData?.data;

  const listPartnerStoreData = await partnerStoreList(id);
  const storeListData = listPartnerStoreData?.data;

  return (
    <Cashier {...{ partnerId: id, data, storeListData, partnerCashierData }} />
  );
};

export default PartnerDetailCashier;
