'use server';
import { paymentSettingList } from '@/services';
import DetailPaymentChannel from '../components/detail-payment-channel';

const TopupCard = async () => {
  const paymentSettingData = await paymentSettingList({
    transactionType: 'TOPUP_CARD',
  });
  return <DetailPaymentChannel {...{ data: paymentSettingData?.data }} />;
};

export default TopupCard;
