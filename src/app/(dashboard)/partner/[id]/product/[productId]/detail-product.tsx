"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { partnerProductSchema } from "@/schemas";
import {
  PartnerProductByIdType,
  PartnerProductCategoryByIdType,
  PartnerProductVariant,
  PartnerStoreType,
} from "@/types/partner";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import FileUploadDropzone from "@/components/ui/file-upload-dropzone";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import useActions from "./actions";
import ProductVariantTable from "./data-table";
import AddVariantModal from "./add-variant-modal";
import ImportVariantModal from "./import-variant-modal";

interface DetailProductProps {
  product: PartnerProductByIdType;
  categories: PartnerProductCategoryByIdType[];
  stores: PartnerStoreType[];
  partnerId: string;
  variants?: PartnerProductVariant[];
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <Button isLoading={pending}>Save</Button>;
};

const UpdateProductForm = ({
  product,
  categories,
  stores,
  partnerId,
}: DetailProductProps) => {
  const [image, setImage] = useState<string>(product.image || "");
  const { editPartnerProductAction } = useActions();
  const form = useForm<z.infer<typeof partnerProductSchema>>({
    resolver: zodResolver(partnerProductSchema),
    defaultValues: {
      ...product,
      store: product.store.id,
    },
  });

  return (
    <div className="grid lg:grid-cols-2 gap-5">
      <div>
        <Form {...form}>
          <form
            className="space-y-2"
            action={(formData: FormData) =>
              editPartnerProductAction(formData, image, partnerId, product.id)
            }
          >
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem className="grid grid-cols-2 items-center">
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder={"Select category"} />
                      </SelectTrigger>

                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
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
                <FormItem className="grid grid-cols-2 items-center">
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
                <FormItem className="grid grid-cols-2 items-center">
                  <FormLabel>Store</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder={"Select store"} />
                      </SelectTrigger>

                      <SelectContent>
                        {stores.map((store) => (
                          <SelectItem key={store.id} value={store.id}>
                            {store.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem className="grid grid-cols-2 items-center">
                  <FormLabel>Status</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder={"Select Status"} />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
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
                <FormItem className="grid grid-cols-2 items-center">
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

            <div className="flex justify-end">
              <SubmitButton />
            </div>
          </form>
        </Form>
      </div>

      <div className="flex justify-end">
        <Avatar className="w-[250px] h-[250px] mb-4" rounded={false}>
          <AvatarImage src={product.image} />
          <AvatarFallback>{product.name}</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
};

const DetailProduct = ({
  product,
  categories,
  stores,
  partnerId,
  variants,
}: DetailProductProps) => {
  return (
    <>
      <div className="flex flex-col gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Product Detail</CardTitle>
            <CardDescription>{product.name}</CardDescription>
          </CardHeader>
          <Separator className="mb-5" />
          <CardContent>
            <UpdateProductForm
              {...{ product, categories, stores, partnerId }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Product Variants</CardTitle>
            <CardDescription>
              {variants?.length ?? 0} variants found
            </CardDescription>
          </CardHeader>

          <CardContent>
            <ProductVariantTable {...{ data: variants ?? [], partnerId }} />
          </CardContent>
        </Card>
      </div>

      <AddVariantModal
        partnerId={partnerId}
        productId={product.id}
        storeId={product.store.id}
      />

      <ImportVariantModal
        partnerId={partnerId}
        productId={product.id}
        storeId={product.store.id}
      />
    </>
  );
};

export default DetailProduct;
