'use server';
import { paymentSettingList } from '@/services';
import DetailPaymentChannel from '../components/detail-payment-channel';

const TopupCazhpoin = async () => {
  const paymentSettingData = await paymentSettingList({
    transactionType: 'TOPUP_CAZHPOIN',
  });

  return <DetailPaymentChannel {...{ data: paymentSettingData?.data }} />;
};

export default TopupCazhpoin;
