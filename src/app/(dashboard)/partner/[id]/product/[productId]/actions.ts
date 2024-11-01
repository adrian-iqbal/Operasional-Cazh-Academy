import { toast } from "@/hooks";
import {
  deletePartnerProductVariant,
  updatePartnerProduct,
  updatePartnerProductVariant,
} from "@/services";
import {
  createPartnerProductVariant,
  importPartnerProductVariant,
} from "@/services/partner-service";
import { ErrorResponseType } from "@/types/general";

export default function useActions() {
  const editPartnerProductAction = async (
    formData: FormData,
    image: string,
    partnerId: string,
    productId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      store: formData.get("store") as string,
      status: formData.get("status") as string,
      image,
    };
    const response = (await updatePartnerProduct(
      partnerId,
      productId,
      data
    )) as ErrorResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "An error occurred",
        description: errors ?? response?.message ?? "Failed to update product",
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: "Product updated successfully",
    });
  };

  const addPartnerProductVariantAction = async (
    formData: FormData,
    partnerId: string,
    productId: string,
    storeId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      hpp: Number(formData.get("hpp")),
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      unit: formData.get("unit") as string,
      precision: Number(formData.get("precision")),
      status: formData.get("status") as string,
      store: storeId,
      variantProductId: productId,
    };

    const response = (await createPartnerProductVariant(
      partnerId,
      data
    )) as ErrorResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "An error occurred",
        description:
          errors ?? response?.message ?? "Failed to add product variant",
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: "Product variant added successfully",
    });
  };

  const editPartnerProductVariantAction = async (
    formData: FormData,
    partnerId: string,
    productId: string,
    storeId: string,
    variantId: string
  ) => {
    const data = {
      name: formData.get("name") as string,
      hpp: Number(formData.get("hpp")),
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      unit: formData.get("unit") as string,
      precision: Number(formData.get("precision")),
      status: formData.get("status") as string,
      variantProductId: productId,
      store: storeId,
    };

    const response = (await updatePartnerProductVariant(
      partnerId,
      productId,
      variantId,
      data
    )) as ErrorResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "An error occurred",
        description:
          errors ?? response?.message ?? "Failed to update product variant",
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: "Product variant updated successfully",
    });
  };

  const deletePartnerProductVariantAction = async (
    partnerId: string,
    productId: string,
    variantId: string
  ) => {
    const response = (await deletePartnerProductVariant(
      partnerId,
      productId,
      variantId
    )) as ErrorResponseType;

    if (!response || response.code === 400) {
      const errors = response.errors
        ?.map((error) => `• ${error.messages.join(", ")}`)
        .join("\n");
      toast({
        title: "An error occurred",
        description:
          errors ?? response?.message ?? "Failed to delete product variant",
        variant: "destructive",
      });

      return;
    }

    toast({
      title: "Success!",
      description: "Product variant deleted successfully",
    });
  };

  const importPartnerProductVariantAction = async (
    urls: string[],
    partnerId: string,
    productId: string,
    storeId: string
  ) => {
    Promise.all(
      urls.map(async (url) => {
        const data = {
          urlSource: url,
          store: storeId,
        };

        const response = (await importPartnerProductVariant(
          partnerId,
          productId,
          data
        )) as ErrorResponseType;

        if (!response || response.code === 400) {
          const errors = response.errors
            ?.map((error) => `• ${error.messages.join(", ")}`)
            .join("\n");
          toast({
            title: "An error occurred",
            description:
              errors ?? response?.message ?? "Failed to import product variant",
            variant: "destructive",
          });

          return;
        }

        toast({
          title: "Success!",
          description: "Product variant imported successfully",
        });
      })
    );
  };

  return {
    addPartnerProductVariantAction,
    editPartnerProductAction,
    editPartnerProductVariantAction,
    deletePartnerProductVariantAction,
    importPartnerProductVariantAction,
  };
}
