import { OrderResponseType } from "@/types/order";
import OrderTable from "./data-table";

interface OrderPageProps {
  data: OrderResponseType | undefined;
  keyword: string;
  payload: {
    orderType: string;
    startDate?: string;
    endDate?: string;
  };
}

const OrderPage = ({ data, keyword, payload }: OrderPageProps) => {
  if (!data) return null;
  return <OrderTable {...{ data, keyword, payload }} />;
};
export default OrderPage;
