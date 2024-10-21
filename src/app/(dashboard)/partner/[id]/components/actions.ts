import { toast } from "@/hooks";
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
} from "@/services";
import { PartnerDataType } from "@/types/partner";
import { addDays, format } from "date-fns";

interface EditPartnerResponse {
  message: string;
  data: PartnerDataType;
}

export default function useActions() {
  const editPartnerAction = async (
    formData: FormData,
    id: string,
    images: { image: string; imageHeaderPrinter: string }
  ) => {
    try {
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

      const result: EditPartnerResponse | null = await editPartner(id, data);

      if (!result) {
        throw Error("Failed to update partner");
      }

      toast({
        title: result.message,
        description: `Partner ${result.data.name} updated successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const addPartnerStoreAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    try {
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

      const result = await addPartnerStore(partnerId, data);

      if (!result) {
        throw Error("Failed to add partner store");
      }

      toast({
        title: result.message,
        description: `Partner store ${result.data.name} added successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const editPartnerStoreAction = async (
    formData: FormData,
    partnerId: string,
    storeId: string
  ) => {
    try {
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
        footerPrinter: (formData.get("footerPrinter") as string).split(","),
        status: formData.get("status") as string,
      };

      const result = await editPartnerStore(partnerId, storeId, data);

      if (!result) {
        throw Error("Failed to update partner store");
      }

      toast({
        title: result.message,
        description: `Partner store ${result.data.name} updated successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const addPartnerCashierAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    try {
      const data = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        storeId: formData.get("store") as string,
      };

      const result = await addPartnerCashier(partnerId, data);

      if (!result) {
        throw Error("Failed to add partner cashier");
      }

      toast({
        title: result.message,
        description: `Partner cashier ${result.data.name} added successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const deletePartnerCashierAction = async (
    partnerId: string,
    cashierId: string
  ) => {
    try {
      const result = await deletePartnerCashier(partnerId, cashierId);

      if (!result) {
        throw Error("Failed to delete partner cashier");
      }

      toast({
        title: result.message,
        description: `Cashier deleted successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const addPartnerProductCategoryAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    try {
      const data = {
        name: formData.get("name") as string,
        status: formData.get("status") as string,
      };

      const result = await addPartnerProductCategory(partnerId, data);

      if (!result) {
        throw Error("Failed to add partner product category");
      }

      toast({
        title: result.message,
        description: `Partner product category ${result.data.name} added successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const editPartnerProductCategoryAction = async (
    partnerId: string,
    productCategoryId: string,
    formData: FormData
  ) => {
    try {
      const data = {
        name: formData.get("name") as string,
        status: formData.get("status") as string,
      };

      const result = await editPartnerProductCategory(
        partnerId,
        productCategoryId,
        data
      );

      if (!result) {
        throw Error("Failed to update partner product category");
      }

      toast({
        title: result.message,
        description: `Partner product category ${result.data.name} updated successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const addPartnerProductAction = async (
    formData: FormData,
    partnerId: string
  ) => {
    try {
      const data = {
        category: formData.get("category") as string,
        name: formData.get("name") as string,
        store: formData.get("store") as string,
        image: formData.get("image") as string,
      };

      const result = await addPartnerProduct(partnerId, data);

      if (!result) {
        throw Error("Failed to add partner product");
      }

      toast({
        title: result.message,
        description: `Partner product ${result.data.name} added successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const addPartnerCampaignAction = async (
    formData: FormData,
    partnerId: string,
    image: string
  ) => {
    try {
      const data = {
        name: formData.get("name") as string,
        image,
      };

      const result = await addPartnerCampaign(partnerId, data);

      if (!result) {
        throw Error("Failed to add partner campaign");
      }

      toast({
        title: result.message,
        description: `Partner campaign ${result.data.name} added successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const editPartnerCampaignAction = async (
    partnerId: string,
    campaignId: string,
    data: Record<string, unknown>
  ) => {
    try {
      const result = await editPartnerCampaign(partnerId, campaignId, data);

      if (!result) {
        throw Error("Failed to update partner campaign");
      }

      toast({
        title: result.message,
        description: `Partner campaign ${result.data.name} updated successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const addPartnerCampaignWalletAction = async (
    formData: FormData,
    campaignId: string
  ) => {
    try {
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
        data.expiredDate = format(
          addDays(new Date(), expiredDays),
          "yyyy-MM-dd"
        );
      } else {
        data.expiredDays = 0;
        data.expiredDate = format(new Date(), "yyyy-MM-dd");
      }

      const result = await addPartnerCampaignWallet(campaignId, data);

      if (!result) {
        throw Error("Failed to add partner campaign wallet");
      }

      toast({
        title: result.message,
        description: `Partner campaign wallet ${result.data.name} added successfully`,
      });
    } catch (error: unknown) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const editPartnerCampaignWalletAction = async (
    formData: FormData,
    campaignId: string,
    walletId: string
  ) => {
    try {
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
        data.expiredDate = format(
          addDays(new Date(), expiredDays),
          "yyyy-MM-dd"
        );
      } else {
        data.expiredDays = 0;
        data.expiredDate = format(new Date(), "yyyy-MM-dd");
      }

      const result = await editPartnerCampaignWallet(
        campaignId,
        walletId,
        data
      );

      if (!result) {
        throw Error("Failed to update partner campaign wallet");
      }

      toast({
        title: result.message,
        description: `Partner campaign wallet ${result.data.name} updated successfully`,
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const generatePartnerMembershipActions = async (
    data: Record<string, unknown>,
    partnerId: string,
    campaignId: string
  ) => {
    try {
      const result = await generatePartnerCampaignMembership(
        partnerId,
        campaignId,
        data
      );

      if (!result) {
        throw Error("Failed to generate partner campaign membership");
      }

      toast({
        title: result.message,
        description: "Partner campaign membership generated successfully",
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const editPartnerVendorAction = async (
    settings: string,
    partnerId: string,
    settingId: string
  ) => {
    try {
      const data = {
        settings,
      };

      const result = await partnerVendorUpdate(partnerId, settingId, data);

      if (!result) {
        throw Error("Failed to update partner vendor");
      }

      toast({
        title: result.message,
        description: `Partner vendor updated successfully`,
      });
    } catch (error) {
      toast({
        title: "An error occured!",
        description: (error as Error)?.message,
        variant: "destructive",
      });
    }
  };

  const editPartnerTransactionAction = async (
    formData: FormData,
    partnerId: string,
    transactionId: string
  ) => {
    try {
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
        throw new Error("Fee should be less than 100%");
      }

      const response = await partnerTransactionUpdate(
        partnerId,
        transactionId,
        data
      );

      if (!response) {
        throw new Error("Failed to update transaction");
      }

      toast({
        title: "Transaction updated",
        description: "Transaction has been updated successfully",
      });
    } catch (error) {
      toast({
        title: "An error occured",
        description: (error as Error).message,
        variant: "destructive",
      });
    }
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
  };
}
