import { PaymentChannelType } from '@/types/payment-setting';
import PaymentChannelTable from './data-table';

const DetailPaymentChannel = ({ data }: { data: PaymentChannelType[] }) => {
  return <PaymentChannelTable {...{ data, totalData: data.length }} />;
};

export default DetailPaymentChannel;
