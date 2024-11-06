import { toast } from "@/hooks";
import { handleErrorMessage } from "@/lib/helpers/general/handle-error-message";
import {
  addPartnerStore,
  editPartner,
  editPartnerStore,
  addPartnerCashier,
  deletePartnerCashier,
  addPartnerProductCategory,
  editPartnerProductCategory,
  addPartnerProduct,
  addPartnerCampaign,
  editPartnerCampaign,
  addPartnerCampaignWallet,
  editPartnerCampaignWallet,
  generatePartnerCampaignMembership,
  partnerVendorUpdate,
  partnerTransactionUpdate,
  partnerSettingUpdate,
  partnerBankingAccountUpdate,
  partnerBankingAccountCreate,
  partnerBankingAccountDelete,
} from "@/services";
import { ResponseType } from "@/types/general";
import {
  PartnerBankingAccountType,
  PartnerCampaignByIdType,
  PartnerCampaignDetailMembershipType,
  PartnerCashierByIdType,
  PartnerDataType,
  PartnerProductByIdType,
  PartnerProductCategoryByIdType,
  PartnerSettingType,
  PartnerStoreType,
} from "@/types/partner";
import { addDays, format } from "date-fns";
import { CampaignWalletType } from "../campaign/[campaignId]/wallet/columns";
import { TransactionType, VendorType } from "@/types/payment-setting";

const partnerSettingValidator = (data: Record<string, unknown>) => {
  const errors = [];

  if (data.collectionStore == null) {
    errors.push("Store collection profit required");
  }

  if (
    data.topupCardFeeModel == "PERCENT" &&
    ((data.topupCardFeeAmount as number) < 0 ||
      (data.topupCardFeeAmount as number) > 100)
  ) {
    errors.push("Topup card fee amount must be between 0% - 100%");
  }

  if (
    data.redeemCardFeeModel == "PERCENT" &&
    ((data.redeemCardFeeAmount as number) < 0 ||
      (data.redeemCardFeeAmount as number) > 100)
  ) {
    errors.push("Redeem card fee amount must be between 0% - 100%");
  }

  if (
    (data.sharingFeePpobPercent as number) < 0 ||
    (data.sharingFeePpobPercent as number) > 100
  ) {
    errors.push("Sharing fee PPOB Percent must be between 0% - 100%");
  }

  if (
    (data.sharingFeeBilling as number) < 0 ||
    (data.sharingFeeBilling as number) > 100
  ) {
    errors.push("Sharing fee billing must be between 0% - 100%");
  }

  if (
    (data.sharingFeePosTopupCard as number) < 0 ||
    (data.sharingFeePosTopupCard as number) > 100
  ) {
    errors.push("Sharing fee pos topup card must be between 0% - 100%");
  }

  if (
    (data.sharingFeePosRedeemCard as number) < 0 ||
    (data.sharingFeePosRedeemCard as number) > 100
  ) {
    errors.push("Sharing fee pos redeem card must be between 0% - 100%");
  }

  if (
    (data.commissionFee as number) < 0 ||
    (data.commissionFee as number) > 100
  ) {
    errors.push("Comission fee must be between 0% - 100%");
  }

  if (
    (data.feeTopupCardQRISPercent as number) < 0 ||
    (data.feeTopupCardQRISPercent as number) > 100
  ) {
    errors.push("Fee topup card QRIS must be between 0% - 100%");
  }

  if (
    (data.feeTopupBillingQRISPercent as number) < 0 ||
    (data.feeTopupBillingQRISPercent as number) > 100
  ) {
    errors.push("Fee topup billing QRIS must be between 0% - 100%");
  }

  return errors;
};

export default function useActions() {
  const editPartnerAction = async (
    formData: FormData,
    id: string,
    images: { image: string; imageHeaderPrinter: string }
  ) => {
    const data = {
      name: formData.get("name") as string,
      company: formData.get("company") as string,
      address: formData.get("address") as string,
      province: formData.get("province") as string,
      city: formData.get("city") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      pic: formData.get("pic") as string,
      picPhone: formData.get("picPhone") as string,
      image: images.image,
      imageHeaderPrinter: images.imageHeaderPrinter,
      package: formData.get("package") as string,
      status: formData.get("status") as string,
    };

    const result = (await editPartner(
      id,
      data
    )) as ResponseType<PartnerDataType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner ${result.data.name} updated successfully`,
    });
  };

  const addPartnerStoreAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      address: formData.get("address") as string,
      phone: formData.get("phone") as string,
      pic: formData.get("pic") as string,
      picPhone: formData.get("picPhone") as string,
      category: formData.get("category") as string,
      isRetailStore: formData.get("isRetailStore") === "true",
      enablePPOB: formData.get("enablePPOB") === "true",
      roundType: formData.get("roundType") as string,
      round: Number(formData.get("round")),
      enableTaxStore: formData.get("enableTaxStore") === "true",
      taxStorePercent: Number(formData.get("taxStorePercent")),
      footerPrinter: formData.get("footerPrinter") as string,
      status: formData.get("status") as string,
    };

    const result = (await addPartnerStore(
      partnerId,
      data
    )) as ResponseType<PartnerStoreType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner store ${result.data.name} added successfully`,
    });
  };

  const editPartnerStoreAction = async (
    formData: FormData,
    footerPrinters: string[],
    partnerId: string,
    storeId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      address: formData.get("address") as string,
      phone: formData.get("phone") as string,
      pic: formData.get("pic") as string,
      picPhone: formData.get("picPhone") as string,
      category: formData.get("category") as string,
      isRetailStore: formData.get("isRetailStore") === "on",
      enablePpob: formData.get("enablePpob") === "on",
      roundType: formData.get("roundType") as string,
      round: Number(formData.get("round")),
      enableTaxStore: formData.get("enableTaxStore") === "on",
      enableDailyLimit: formData.get("enableDailyLimit") === "on",
      taxStoreName: formData.get("taxStoreName") as string,
      taxStorePercent: Number(formData.get("taxStorePercent")),
      footerPrinters,
      status: formData.get("status") as string,
    };

    const result = (await editPartnerStore(
      partnerId,
      storeId,
      data
    )) as ResponseType<PartnerStoreType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner store ${result.data.name} updated successfully`,
    });
  };

  const addPartnerCashierAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      storeId: formData.get("store") as string,
    };

    const result = (await addPartnerCashier(
      partnerId,
      data
    )) as ResponseType<PartnerCashierByIdType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner cashier ${result.data.user.name} added successfully`,
    });
  };

  const deletePartnerCashierAction = async (
    partnerId: string,
    cashierId: string
  ) => {
    const result = (await deletePartnerCashier(
      partnerId,
      cashierId
    )) as ResponseType<PartnerCashierByIdType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Cashier deleted successfully`,
    });
  };

  const addPartnerProductCategoryAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      status: formData.get("status") as string,
    };

    const result = (await addPartnerProductCategory(
      partnerId,
      data
    )) as ResponseType<PartnerProductCategoryByIdType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner product category ${result.data.name} added successfully`,
    });
  };

  const editPartnerProductCategoryAction = async (
    partnerId: string,
    productCategoryId: string,
    formData: FormData
  ) => {
    const data = {
      name: formData.get("name") as string,
      status: formData.get("status") as string,
    };

    const result = (await editPartnerProductCategory(
      partnerId,
      productCategoryId,
      data
    )) as ResponseType<PartnerProductCategoryByIdType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner product category ${result.data.name} updated successfully`,
    });
  };

  const addPartnerProductAction = async (
    formData: FormData,
    image: string,
    partnerId: string
  ) => {
    const data = {
      category: formData.get("category") as string,
      name: formData.get("name") as string,
      store: formData.get("store") as string,
      image,
    };

    const result = (await addPartnerProduct(
      partnerId,
      data
    )) as ResponseType<PartnerProductByIdType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner product ${result.data.name} added successfully`,
    });
  };

  const addPartnerCampaignAction = async (
    formData: FormData,
    partnerId: string,
    image: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      image,
    };

    const result = (await addPartnerCampaign(
      partnerId,
      data
    )) as ResponseType<PartnerCampaignByIdType>;

    const errorMessage = handleErrorMessage(result);

    console.log(errorMessage);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner campaign ${result.data.name} added successfully`,
    });
  };

  const editPartnerCampaignAction = async (
    partnerId: string,
    campaignId: string,
    data: Record<string, unknown>
  ) => {
    const result = (await editPartnerCampaign(
      partnerId,
      campaignId,
      data
    )) as ResponseType<PartnerCampaignByIdType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner campaign ${result.data.name} updated successfully`,
    });
  };

  const addPartnerCampaignWalletAction = async (
    formData: FormData,
    campaignId: string
  ) => {
    const expiredType = formData.get("expiredType") as string;
    const expiredDays = Number(formData.get("expiredDays"));

    const data = {
      name: formData.get("name") as string,
      createdAt: formData.get("createdAt") as string,
      id: formData.get("id") as string,
      unit: formData.get("unit") as string,
      rate: Number(formData.get("rate")),
      autoShow: formData.get("autoShow") == "on",
      isSuffixUnit: formData.get("isSuffixUnit") == "on",
      expiredType: formData.get("expiredType") as string,
      status: formData.get("status") as string,
      expiredDays,
      expiredDate: "",
    };

    if (expiredType == "normal") {
      data.expiredDate = format(addDays(new Date(), expiredDays), "yyyy-MM-dd");
    } else {
      data.expiredDays = 0;
      data.expiredDate = format(new Date(), "yyyy-MM-dd");
    }

    const result = (await addPartnerCampaignWallet(
      campaignId,
      data
    )) as ResponseType<CampaignWalletType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner campaign wallet ${result.data.name} added successfully`,
    });
  };

  const editPartnerCampaignWalletAction = async (
    formData: FormData,
    campaignId: string,
    walletId: string
  ) => {
    const expiredType = formData.get("expiredType") as string;
    const expiredDays = Number(formData.get("expiredDays"));

    const data = {
      name: formData.get("name") as string,
      createdAt: formData.get("createdAt") as string,
      id: formData.get("id") as string,
      unit: formData.get("unit") as string,
      rate: Number(formData.get("rate")),
      autoShow: formData.get("autoShow") == "on",
      isSuffixUnit: formData.get("isSuffixUnit") == "on",
      expiredType: formData.get("expiredType") as string,
      status: formData.get("status") as string,
      expiredDays,
      expiredDate: "",
    };

    if (expiredType == "normal") {
      data.expiredDate = format(addDays(new Date(), expiredDays), "yyyy-MM-dd");
    } else {
      data.expiredDays = 0;
      data.expiredDate = format(new Date(), "yyyy-MM-dd");
    }

    const result = (await editPartnerCampaignWallet(
      campaignId,
      walletId,
      data
    )) as ResponseType<CampaignWalletType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner campaign wallet ${result.data.name} updated successfully`,
    });
  };

  const generatePartnerMembershipActions = async (
    data: Record<string, unknown>,
    partnerId: string,
    campaignId: string
  ) => {
    const result = (await generatePartnerCampaignMembership(
      partnerId,
      campaignId,
      data
    )) as ResponseType<PartnerCampaignDetailMembershipType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: "Partner campaign membership generated successfully",
    });
  };

  const editPartnerVendorAction = async (
    logo: string,
    settings: string,
    partnerId: string,
    settingId: string
  ) => {
    const data = {
      logo,
      settings,
    };

    const result = (await partnerVendorUpdate(
      partnerId,
      settingId,
      data
    )) as ResponseType<VendorType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner vendor updated successfully`,
    });
  };

  const editPartnerTransactionAction = async (
    formData: FormData,
    partnerId: string,
    transactionId: string
  ) => {
    const data = {
      sequence: formData.get("sequence"),
      type: formData.get("type"),
      paymentMethodId: formData.get("paymentMethodId"),
      paymentVendorId: formData.get("paymentVendorId"),
      minimumAmount: formData.get("minimumAmount"),
      fee: formData.get("fee"),
      feeModel: formData.get("feeModel"),
      instructionLink: formData.get("instructionLink"),
      paymentLink: formData.get("paymentLink") == "on",
      status: formData.get("status"),
      partnerOverride: true,
    };

    const fee = Number(data.fee);
    if (data.feeModel == "percent" && !isNaN(fee) && fee > 100) {
      toast({
        title: "Fee Error",
        description: "Fee percentage must be less than 100%",
        variant: "destructive",
      });

      return;
    }

    const response = (await partnerTransactionUpdate(
      partnerId,
      transactionId,
      data
    )) as ResponseType<TransactionType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Transaction updated",
      description: "Transaction has been updated successfully",
    });
  };

  const editPartnerSettingAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    const data = {
      collectionStore: formData.get("collectionStore"),
      featureCard: formData.get("featureCard") == "on",
      installmentInvoiceBilling:
        formData.get("installmentInvoiceBilling") == "on",
      topupCardFeeType: formData.get("topupCardFeeType"),
      topupCardFeeModel: formData.get("topupCardFeeModel"),
      topupCardFeeAmount: formData.get("topupCardFeeAmount"),
      redeemCardFeeType: formData.get("redeemCardFeeType"),
      redeemCardFeeModel: formData.get("redeemCardFeeModel"),
      redeemCardFeeAmount: formData.get("redeemCardFeeAmount"),
      sharingFeePpobPercent: formData.get("sharingFeePpobPercent"),
      campaignCustomerType: formData.get("campaignCustomerType"),
      campaignBillingType: formData.get("campaignBillingType"),
      globalCustomer: formData.get("globalCustomer") == "on",
      allowMinusStockOrder: formData.get("allowMinusStockOrder") == "on",
      sharingFeeBilling: formData.get("sharingFeeBilling"),
      feeTransferBilling: formData.get("feeTransferBilling"),
      feeOnlineBilling: formData.get("feeOnlineBilling"),
      feeDonationBilling: formData.get("feeDonationBilling"),
      feeEwalletBilling: formData.get("feeEwalletBilling"),
      feeTopupCardQRISPercent: formData.get("feeTopupCardQRISPercent"),
      feeTopupBillingQRISPercent: formData.get("feeTopupBillingQRISPercent"),
      posTopupCardFeeAmount: formData.get("posTopupCardFeeAmount"),
      sharingFeePosTopupCard: formData.get("sharingFeePosTopupCard"),
      posRedeemCardFeeAmount: formData.get("posRedeemCardFeeAmount"),
      sharingFeePosRedeemCard: formData.get("sharingFeePosRedeemCard"),
      commissionFee: formData.get("commissionFee"),
      pinMembershipCard: formData.get("pinMembershipCard") == "on",
      defaultPaymentType: formData.get("defaultPaymentType"),
      feeSavingsExternal: formData.get("feeSavingsExternal"),
      feeSavingsInternal: formData.get("feeSavingsInternal"),
      isBniDirect: formData.get("isBniDirect") == "on",
      isBsiDirect: formData.get("isBsiDirect") == "on",
      cidBniDirect: formData.get("cidBniDirect"),
      feeBniDirect: formData.get("feeBniDirect"),
      feeBsiDirect: formData.get("feeBsiDirect"),
      secretKeyBniDirect: formData.get("secretKeyBniDirect"),
      prefixBniDirect: formData.get("prefixBniDirect"),
      activateCashPaymentBilling:
        formData.get("activateCashPaymentBilling") == "on",
      enableWithdrawPosLite: formData.get("enableWithdrawPosLite") == "on",
      campaignCustomer:
        formData.get("campaignCustomer") == "not set"
          ? null
          : formData.get("campaignCustomer"),
      campaignBilling:
        formData.get("campaignBilling") == "not set"
          ? null
          : formData.get("campaignBilling"),
      secretKeyBilling: formData.get("secretKeyBilling") ?? null,
      invoiceTypeBilling: formData.get("invoiceTypeBilling") ?? null,
      baseUrlBilling: formData.get("baseUrlBilling") ?? null,
      tokenBilling: formData.get("tokenBilling") ?? null,
      emailTemplateCustomer: formData.get("emailTemplateCustomer") ?? null,
      emailTemplateBilling: formData.get("emailTemplateBilling") ?? null,
      baseUrlCBS: formData.get("baseUrlCBS") ?? null,
      tokenCBS: formData.get("tokenCBS") ?? null,
      secretKeyCBS: formData.get("secretKeyCBS") ?? null,
    };

    const errors = partnerSettingValidator(data);

    if (errors.length > 0) {
      toast({
        title: "Validation Error",
        description: errors[0],
        variant: "destructive",
      });

      return;
    }

    const response = (await partnerSettingUpdate(
      partnerId,
      data
    )) as ResponseType<PartnerSettingType>;

    const errorMessage = handleErrorMessage(response);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success",
      description: "Partner setting updated successfully",
    });
  };

  const addPartnerBankingAccountAction = async (
    formData: FormData,
    partnerId: string,
    bank: Record<string, unknown>
  ) => {
    const data = {
      bankCode: bank.code,
      bank: bank.name,
      accountHolderName: formData.get("accountHolderName"),
      accountNumber: formData.get("accountNumber"),
      default: formData.get("default") == "on",
    };

    const result = (await partnerBankingAccountCreate(
      partnerId,
      data
    )) as ResponseType<PartnerBankingAccountType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner banking account added successfully`,
    });
  };

  const editPartnerBankingAccountAction = async (
    formData: FormData,
    partnerId: string,
    bankAccountId: string,
    bank: Record<string, unknown>
  ) => {
    const data = {
      bankCode: bank.code,
      bank: bank.name,
      accountHolderName: formData.get("accountHolderName"),
      accountNumber: formData.get("accountNumber"),
      default: formData.get("default") == "on",
    };

    const result = (await partnerBankingAccountUpdate(
      partnerId,
      bankAccountId,
      data
    )) as ResponseType<PartnerBankingAccountType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: result.message,
      description: `Partner banking account updated successfully`,
    });
  };

  const deletePartnerBankingAccountAction = async (
    partnerId: string,
    bankAccountId: string
  ) => {
    const result = (await partnerBankingAccountDelete(
      partnerId,
      bankAccountId
    )) as ResponseType<PartnerBankingAccountType>;

    const errorMessage = handleErrorMessage(result);

    if (errorMessage) {
      toast({
        title: "An error occured!",
        description: errorMessage,
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success",
      description: `Partner banking account deleted successfully`,
    });
  };

  return {
    editPartnerAction,
    addPartnerStoreAction,
    editPartnerStoreAction,
    addPartnerCashierAction,
    deletePartnerCashierAction,
    addPartnerProductCategoryAction,
    editPartnerProductCategoryAction,
    addPartnerProductAction,
    addPartnerCampaignAction,
    editPartnerCampaignAction,
    addPartnerCampaignWalletAction,
    editPartnerCampaignWalletAction,
    generatePartnerMembershipActions,
    editPartnerVendorAction,
    editPartnerTransactionAction,
    editPartnerSettingAction,
    editPartnerBankingAccountAction,
    addPartnerBankingAccountAction,
    deletePartnerBankingAccountAction,
  };
}
