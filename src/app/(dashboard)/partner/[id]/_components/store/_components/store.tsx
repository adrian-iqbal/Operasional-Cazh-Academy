'use client';

import { useCurrentParams } from '@/hooks';
import { useRouter } from 'next/navigation';

// import { PartnerStoreModal } from '../../../_modal/partner-store-modal'
import PartnerStoreTable from '../store-table';
import HeaderActionButton from '../store-table/header-action-button';
import { PartnerCategoryStoreType } from '@/app/(dashboard)/partner/partner';

export default function Store({
  partnerId,
  data,
  storeData,
  categoryStore,
}: {
  partnerId: string;
  data: any;
  storeData: any;
  categoryStore: PartnerCategoryStoreType[];
}) {
  const router = useRouter();
  const { currentParams, replace } = useCurrentParams();
  const isVisible =
    currentParams.has('selectedStore') ||
    currentParams.get('isAddStore') === 'true';

  const setIsVisible = (v: boolean, id?: string) => {
    if (v) {
      if (id) {
        currentParams.set('selectedStore', id);
      } else {
        currentParams.set('isAddStore', 'true');
      }
    } else {
      if (currentParams.has('selectedStore')) {
        currentParams.delete('selectedStore');
      }
      if (currentParams.has('isAddStore')) {
        currentParams.delete('isAddStore');
      }
    }
    replace();
    router.refresh();
  };

  const onItemClick = (item: { id: string }) => {
    setIsVisible(true, item.id);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  return (
    <div>
      <div className="px-4 pt-4">
        <HeaderActionButton {...{ setIsVisible }} />
      </div>
      <PartnerStoreTable {...{ data, onItemClick }} />

      {/* <PartnerStoreModal {...{ partnerId, isVisible, handleClose, storeData, categoryStore }} /> */}
    </div>
  );
}
