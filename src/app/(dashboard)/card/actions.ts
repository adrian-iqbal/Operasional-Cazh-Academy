import { toast } from "@/hooks";
import { jsonExport } from "@/lib/helpers";
import { cardList } from "@/services";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

// Initialize plugins
dayjs.extend(utc);
dayjs.extend(timezone);

export default function useActions() {
  const exportAction = async (payload: Record<string, unknown>) => {
    try {
      let isGetData = true;
      let page = 1;
      const results = [];

      do {
        try {
          const { data: response } = await cardList({
            page,
            perPage: 1000,
            ...payload,
          });

          for (const cardData of response.data) {
            let balance = 0;
            if (cardData.dataRelation && cardData.dataRelation.walletBalances) {
              balance = cardData.dataRelation.walletBalances;
            }

            const tempData = {
              Partner: cardData.partner ? cardData.partner.name : "",
              User: cardData.user ? cardData.user.name : "",
              Email: cardData.user ? cardData.user.email : "",
              HP: cardData.user ? cardData.user.phoneNumber : "",
              "Card No.": cardData.cardNo || "",
              Balance: balance || 0,
              Status: cardData.status || "",
              "Last Transaction": cardData.lastTransaction
                ? dayjs(cardData.lastTransaction.createdAt)
                    .tz("Asia/Jakarta")
                    .format("DD/MM/YYYY HH:mm:ss Z")
                : "",
            };
            results.push(tempData);
          }

          toast({
            title: "Exporting...",
            variant: "info",
            description: `Exporting ${results.length} data from page ${page}`,
          });

          await new Promise((resolve) => setTimeout(() => resolve(true), 1000));
          page += 1;
          isGetData = response.data.length > 0;
        } catch (error) {
          toast({
            title: "An error occured!",
            description: (error as Error)?.message,
            variant: "destructive",
          });

          isGetData = false;
        }
      } while (isGetData);

      const headers = [
        "Partner",
        "User",
        "Email",
        "HP",
        "Card No.",
        "Balance",
        "Status",
        "Last Transaction",
      ];
      const dataToExport = results.map((result) => [
        result.Partner,
        result.User,
        result.Email,
        result.HP,
        result["Card No."],
        result.Balance.toString(),
        result.Status,
        result["Last Transaction"],
      ]);
      jsonExport([headers, ...dataToExport], "card");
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
