import { OTPType } from "@/types/otp";
import { toast } from "@/hooks";
import { jsonExport } from "@/lib/helpers";
import { formatDateSeparator } from "@/lib/helpers";
import { otpList } from "@/services";

export default function useActions() {
  const exportAction = async (data: OTPType[], keyword: string = "") => {
    try {
      let isGetData = true;
      let page = 1;
      const perPage = 1000;
      const results = [];

      do {
        try {
          const { data: response } = await otpList(perPage, page, keyword);

          for (const otpData of response.data) {
            const tempData = {
              Type: otpData.type || "",
              Phone: otpData.userRelation?.phoneNumber || "",
              Name: otpData.userRelation?.name || "",
              OTP: otpData.otp || "",
              Status: otpData.status || "",
              "Created By": otpData.userRequest?.name || "",
              "Created At":
                formatDateSeparator({ param: new Date(otpData.createdAt) }) ||
                "",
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
        "Type",
        "Phone",
        "Name",
        "OTP",
        "Status",
        "Created By",
        "Created At",
      ];
      const dataToExport = results.map((item) => [
        item.Type,
        item.Phone,
        item.Name,
        item.OTP.toString(),
        item.Status,
        item["Created By"],
        item["Created At"],
      ]);
      jsonExport([headers, ...dataToExport], "otp");

      toast({
        title: "Success",
        variant: "default",
        description: `Exporting ${results.length} data`,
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
