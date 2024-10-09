import { toast } from "@/hooks";
import dayjs from "dayjs";
import { jsonExport } from "@/lib/helpers";
import { orderList } from "@/services";

export default function useActions() {
  const exportAction = async (
    keyword: string,
    data: Record<string, unknown>
  ) => {
    try {
      toast({
        title: "Exporting order data...",
        description: "Please wait a moment",
        variant: "default",
      });

      const results = [];
      let isGetData: boolean = true;
      let page = 1;

      do {
        try {
          const perPage = 1000;
          const response = await orderList(perPage, page, keyword, data);
          console.log(response);

          for (const orderData of response.data.data) {
            let statusData = "";
            if (orderData.paymentType === "credit") {
              if (orderData.unpaid > 0 && orderData.status !== "canceled") {
                statusData = "Not Settled";
              } else if (
                orderData.unpaid === 0 &&
                orderData.status !== "canceled"
              ) {
                statusData = "Settled";
              } else if (orderData.status === "canceled") {
                statusData = "Canceled";
              } else {
                statusData = orderData.status;
              }
            } else if (orderData.paymentType !== "credit") {
              if (orderData.status === "success") {
                statusData = "Success";
              } else if (orderData.status === "pending") {
                statusData = "Pending";
              } else if (orderData.status === "canceled") {
                statusData = "Canceled";
              } else {
                statusData = `Failed (${orderData.status})`;
              }
            }
            const tempData = {
              Client: orderData.client?.name || "-",
              OrderID: orderData.refId,
              Date: dayjs(orderData.createdAt).format("YYYY-MM-DD HH:mm:ss"),
              OrderType: orderData.type,
              "Payment Method": orderData.paymentType,
              Customer: (orderData.user && orderData.user.name) || "-",
              Partner: (orderData.partner && orderData.partner.name) || "-",
              Store: (orderData.store && orderData.store.name) || "-",
              Cashier: (orderData.cashier && orderData.cashier.name) || "-",
              Amount: orderData.amount,
              Total: orderData.total,
              Fee: orderData.total - orderData.amount,
              Status: statusData,
              Notes: orderData?.notes?.replace?.(/"/g, "'") || "-",
              Vendor: orderData?.items?.[0]?.vendor || "-",
            };
            results.push(tempData);
          }
          await new Promise((resolve) => setTimeout(() => resolve(true), 500));
          page += 1;
          isGetData = response.data.data.length > 0;
        } catch (error) {
          await new Promise((resolve) => setTimeout(() => resolve(true), 1000));
        }
      } while (isGetData);

      const headers = [
        "Client",
        "OrderID",
        "Date",
        "OrderType",
        "Payment Method",
        "Customer",
        "Partner",
        "Store",
        "Cashier",
        "Amount",
        "Total",
        "Fee",
        "Status",
        "Notes",
        "Vendor",
      ];
      const dataToExport = results.map((order) => [
        order.Client,
        order.OrderID,
        order.Date,
        order.OrderType,
        order["Payment Method"],
        order.Customer,
        order.Partner,
        order.Store,
        order.Cashier,
        order.Amount.toString(),
        order.Total.toString(),
        order.Fee.toString(),
        order.Status,
        order.Notes,
        order.Vendor,
      ]);
      jsonExport([headers, ...dataToExport], "order-data");

      toast({
        title: "Success!",
        description: "Export order data success",
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  return { exportAction };
}
