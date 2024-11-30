"use client";
import { OrderResponseType } from "@/types/order";
import OrderTable from "./data-table";
import { toast } from "@/hooks";

interface OrderPageProps {
  data: OrderResponseType | undefined;
  keyword: string;
  error?: string;
  payload: {
    orderType: string;
    startDate?: string;
    endDate?: string;
  };
}

const OrderPage = ({ data, keyword, payload, error }: OrderPageProps) => {
  if (error) {
    toast({
      title: "An error occured!",
      variant: "destructive",
      description: error,
    });

    data = {
      data: [],
      count: 0,
      sums: {
        amount: 0,
        total: 0,
        fee: 0
      },
    };
  }
  if (!data) return null;
  return <OrderTable {...{ data, keyword, payload }} />;
};
export default OrderPage;
