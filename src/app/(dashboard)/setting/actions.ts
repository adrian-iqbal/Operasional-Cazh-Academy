import { toast } from "@/hooks";
import { updateSetting } from "@/services";
import { SettingType } from "@/types/general";

interface ResponseType {
  code: number;
  message: string;
  errors?: {
    field: string;
    location: string;
    messages: string[];
  }[];
}

const validationSetting = (data: SettingType) => {
  const errors = [];
  if (
    (data.withdrawBankFee as unknown as string) === "" ||
    data.withdrawBankFee === undefined ||
    data.withdrawBankFee === null
  ) {
    errors.push("Please input Withdraw Bank Fee field");
  }

  if (
    (data.minimumWithdrawCazhboxPartner as unknown as string) === "" ||
    data.minimumWithdrawCazhboxPartner === undefined ||
    data.minimumWithdrawCazhboxPartner === null
  ) {
    errors.push("Please input Minimum Withdraw Cazhbox Partner field");
  }

  if (
    (data.minimumTopupPartnerCard as unknown as string) === "" ||
    data.minimumTopupPartnerCard === undefined ||
    data.minimumTopupPartnerCard === null
  ) {
    errors.push("Please input Minimum Topup Partner Card field");
  }

  if (
    data.footerPrinter === "" ||
    data.footerPrinter === undefined ||
    data.footerPrinter === null
  ) {
    errors.push("Please input Footer Printer field");
  }

  if (
    (data.tolerancePackageExpiredDays as unknown as string) === "" ||
    data.tolerancePackageExpiredDays === undefined ||
    data.tolerancePackageExpiredDays === null
  ) {
    errors.push("Please input Tolerance Package Expired Days field");
  }

  if (
    (data.commisionInvitationPartnerFromPartner as unknown as string) === "" ||
    data.commisionInvitationPartnerFromPartner === undefined ||
    data.commisionInvitationPartnerFromPartner === null
  ) {
    errors.push("Please input Commision Invitation Partner From Partner field");
  }

  if (
    (data.minimumTopupCazhboxViaVA as unknown as string) === "" ||
    data.minimumTopupCazhboxViaVA === undefined ||
    data.minimumTopupCazhboxViaVA === null
  ) {
    errors.push("Please input Minimum Topup Cazhbox Via Virtual Account field");
  }

  if (
    (data.feeTopupCazhboxViaVA as unknown as string) === "" ||
    data.feeTopupCazhboxViaVA === undefined ||
    data.feeTopupCazhboxViaVA === null
  ) {
    errors.push("Please input Fee Topup Cazhbox Via Virtual Account field");
  }

  if (
    (data.feeTopupCazhboxViaQRISPercent as unknown as string) === "" ||
    data.feeTopupCazhboxViaQRISPercent === undefined ||
    data.feeTopupCazhboxViaQRISPercent === null
  ) {
    errors.push("Please input Fee Topup Cazhbox Via QRIS (%) field");
  }

  if (
    data.feeTopupCazhboxViaQRISPercent < 0 ||
    data.feeTopupCazhboxViaQRISPercent > 100
  ) {
    errors.push("Fee Topup Cazhbox Via QRIS is between 0 to 100");
  }

  if (
    (data.feeTopupCardViaDanaPercent as unknown as string) === "" ||
    data.feeTopupCardViaDanaPercent === undefined ||
    data.feeTopupCardViaDanaPercent === null
  ) {
    errors.push("Please input Fee Topup Card Via Dana Native (%) field");
  }

  if (
    data.feeTopupCardViaDanaPercent < 0 ||
    data.feeTopupCardViaDanaPercent > 100
  ) {
    errors.push("Fee Topup Card Via Dana Native is between 0 to 100");
  }

  if (
    (data.feeTransferCazhbox as unknown as string) === "" ||
    data.feeTransferCazhbox === undefined ||
    data.feeTransferCazhbox === null
  ) {
    errors.push("Please input Fee Tramsfer Cazhbox field");
  }

  if (
    (data.feeDisbursementDana as unknown as string) === "" ||
    data.feeDisbursementDana === undefined ||
    data.feeDisbursementDana === null
  ) {
    errors.push("Please input Fee Disbursement Dana Native field");
  }

  if (
    (data.mdrGOPAYBasic as unknown as string) === "" ||
    data.mdrGOPAYBasic === undefined ||
    data.mdrGOPAYBasic === null
  ) {
    errors.push("Please input MDR GOPAY Basic User field");
  }

  if (
    (data.mdrGOPAYPaid as unknown as string) === "" ||
    data.mdrGOPAYPaid === undefined ||
    data.mdrGOPAYPaid === null
  ) {
    errors.push("Please input MDR GOPAY Paid User field");
  }

  if (
    (data.mdrOVOBasic as unknown as string) === "" ||
    data.mdrOVOBasic === undefined ||
    data.mdrOVOBasic === null
  ) {
    errors.push("Please input MDR OVO Basic User field");
  }

  if (
    (data.mdrOVOPaid as unknown as string) === "" ||
    data.mdrOVOPaid === undefined ||
    data.mdrOVOPaid === null
  ) {
    errors.push("Please input MDR OVO Paid User field");
  }

  if (
    (data.mdrLINKAJABasic as unknown as string) === "" ||
    data.mdrLINKAJABasic === undefined ||
    data.mdrLINKAJABasic === null
  ) {
    errors.push("Please input MDR LinkAja Basic User field");
  }

  if (
    (data.mdrLINKAJAPaid as unknown as string) === "" ||
    data.mdrLINKAJAPaid === undefined ||
    data.mdrLINKAJAPaid === null
  ) {
    errors.push("Please input MDR LinkAja Paid User field");
  }

  if (
    (data.mdrDANABasic as unknown as string) === "" ||
    data.mdrDANABasic === undefined ||
    data.mdrDANABasic === null
  ) {
    errors.push("Please input MDR Dana Basic User field");
  }

  if (
    (data.mdrDANAPaid as unknown as string) === "" ||
    data.mdrDANAPaid === undefined ||
    data.mdrDANAPaid === null
  ) {
    errors.push("Please input MDR Dana Paid User field");
  }

  if (
    (data.mdrSHOPEEBasic as unknown as string) === "" ||
    data.mdrSHOPEEBasic === undefined ||
    data.mdrSHOPEEBasic === null
  ) {
    errors.push("Please input MDR Shopee Basic User field");
  }

  if (
    (data.mdrSHOPEEPaid as unknown as string) === "" ||
    data.mdrSHOPEEPaid === undefined ||
    data.mdrSHOPEEPaid === null
  ) {
    errors.push("Please input Shopee Dana Paid User field");
  }

  if (
    (data.expiredQRIS as unknown as string) === "" ||
    data.expiredQRIS === undefined ||
    data.expiredQRIS === null
  ) {
    errors.push("Please input Expired QRIS field");
  }

  return errors;
};

export default function useActions() {
  const editSettingAction = async (
    formData: FormData,
    availableVa: string[],
    availableEwallet: string[],
    menuPPOB: { label: string; status: boolean }[]
  ) => {
    const data = {
      withdrawBankFee: formData.get("withdrawBankFee"),
      minimumWithdrawCazhboxPartner: formData.get(
        "minimumWithdrawCazhboxPartner"
      ),
      minimumTopupPartnerCard: formData.get("minimumTopupPartnerCard"),
      footerPrinter: formData.get("footerPrinter"),
      tolerancePackageExpiredDays: formData.get("tolerancePackageExpiredDays"),
      commisionInvitationPartnerFromPartner: formData.get(
        "commisionInvitationPartnerFromPartner"
      ),
      minimumTopupCazhboxViaVA: formData.get("minimumTopupCazhboxViaVA"),
      feeTopupCazhboxViaVA: formData.get("feeTopupCazhboxViaVA"),
      feeTopupCazhboxViaQRISPercent: formData.get(
        "feeTopupCazhboxViaQRISPercent"
      ),
      feeTopupCardViaDanaPercent: formData.get("feeTopupCardViaDanaPercent"),
      feeTransferCazhbox: formData.get("feeTransferCazhbox"),
      feeDisbursementDana: formData.get("feeDisbursementDana"),
      showAdsForFreeUser: formData.get("showAdsForFreeUser") == "on",
      smsVendor: formData.get("smsVendor"),
      availableVa,
      qrisVendor: formData.get("qrisVendor"),
      availableEwallet,
      mdrGOPAYBasic: formData.get("mdrGOPAYBasic"),
      mdrGOPAYPaid: formData.get("mdrGOPAYPaid"),
      mdrOVOBasic: formData.get("mdrOVOBasic"),
      mdrOVOPaid: formData.get("mdrOVOPaid"),
      mdrLINKAJABasic: formData.get("mdrLINKAJABasic"),
      mdrLINKAJAPaid: formData.get("mdrLINKAJAPaid"),
      mdrDANABasic: formData.get("mdrDANABasic"),
      mdrDANAPaid: formData.get("mdrDANAPaid"),
      mdrSHOPEEBasic: formData.get("mdrSHOPEEBasic"),
      mdrSHOPEEPaid: formData.get("mdrSHOPEEPaid"),
      feeTopupCardViaCazhbox: formData.get("feeTopupCardViaCazhbox"),
      defaultOTP: formData.get("defaultOTP"),
      expiredQRIS: formData.get("expiredQRIS"),
      menuPPOB,
    };

    const errors = validationSetting(data as unknown as SettingType);

    if (errors) {
      const listError = errors?.map((error) => `• ${error}`).join("\n");
      toast({
        title: "Error",
        description: listError,
        variant: "destructive",
      });

      return;
    }

    const response = (await updateSetting(data)) as ResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");

      toast({
        title: "Error",
        description: errors ?? response?.message ?? "Failed to update setting",
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: "Setting updated successfully",
    });
  };

  return { editSettingAction };
}
