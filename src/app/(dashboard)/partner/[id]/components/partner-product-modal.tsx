"use client";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { partnerProductSchema } from "@/schemas";
import {
  PartnerProductCategoryByIdType,
  PartnerStoreType,
} from "@/types/partner";
import useActions from "./actions";
import { useFormStatus } from "react-dom";
import { useCurrentParams } from "@/hooks";
import FileUploadDropzone from "@/components/ui/file-upload-dropzone";
import { useState } from "react";

type PartnerProductModalProps = {
  partnerId: string;
  productCategoryData?: PartnerProductCategoryByIdType[];
  storeData?: PartnerStoreType[];
};

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();
  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        currentParams.delete("isAddProduct");
        currentParams.delete("selectedProduct");
        replace();
      }}
    >
      Save
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  const { currentParams, replace } = useCurrentParams();
  return (
    <AlertDialogCancel
      onClick={() => {
        currentParams.delete("isAddProduct");
        currentParams.delete("selectedProduct");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const PartnerProductForm = ({
  partnerId,
  productCategoryData,
  storeData,
}: PartnerProductModalProps) => {
  const { addPartnerProductAction } = useActions();
  const [image, setImage] = useState<string>("");
  const form = useForm<z.infer<typeof partnerProductSchema>>({
    resolver: zodResolver(partnerProductSchema),
    defaultValues: {
      category: "",
      name: "",
      store: "",
      image: "",
    },
  });

  return (
    <Form {...form}>
      <form
        action={(formData: FormData) =>
          addPartnerProductAction(formData, image, partnerId)
        }
      >
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  name="category"
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Category</SelectLabel>
                      {productCategoryData?.map((category) => (
                        <SelectItem key={category.id} value={category.name}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="store"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Store</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  name="store"
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="select a store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Category</SelectLabel>
                      {storeData?.map((store) => (
                        <SelectItem key={store.id} value={store.id}>
                          {store.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="image"
          render={() => (
            <FormItem>
              <FormLabel>Image</FormLabel>
              <FormControl>
                <FileUploadDropzone
                  onUploadedFile={(urls: string[]) => setImage(urls[0])}
                  folder="partner"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <AlertDialogFooter className="mt-4">
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const AddPartnerProductModal = ({
  partnerId,
  productCategoryData,
  storeData,
}: PartnerProductModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddProduct")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Product</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>
        <PartnerProductForm
          {...{ partnerId, productCategoryData, storeData }}
        />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const PartnerProductModal = ({
  partnerId,
  productCategoryData,
  storeData,
}: PartnerProductModalProps) => {
  return (
    <>
      <AddPartnerProductModal
        {...{ partnerId, productCategoryData, storeData }}
      />
    </>
  );
};

export default PartnerProductModal;
