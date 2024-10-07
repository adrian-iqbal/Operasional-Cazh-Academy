import { OrderResponseType } from '@/types/order';
import OrderTable from './data-table';

const OrderPage = ({ data }: { data: OrderResponseType }) => {
  if (!data) return null;
  return <OrderTable data={data} />;
};
export default OrderPage;
