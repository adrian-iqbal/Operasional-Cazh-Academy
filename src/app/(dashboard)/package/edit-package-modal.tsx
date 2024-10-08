"use client";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { PackageType } from "@/types/package";
import { useFormStatus } from "react-dom";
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
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { packageSchema } from "@/schemas/package-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import useActions from "./actions";
import { Switch } from "@/components/ui/switch";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <Button isLoading={pending}>Save</Button>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const EditPackageForm = ({ data }: { data: PackageType }) => {
  const { editPackageAction } = useActions();
  const form = useForm<z.infer<typeof packageSchema>>({
    resolver: zodResolver(packageSchema),
    defaultValues: {
      name: data.name,
      type: data.type,
      description: data.description,
      maxStore: data.maxStore,
      maxCashier: data.maxCashier,
      maxProduct: data.maxProduct,
      maxVariant: data.maxVariant,
      expiredDays: data.expiredDays,
      expiredDaysDiscount: data.expiredDaysDiscount,
      price: data.price,
      priceDiscount: data.priceDiscount,
      status: data.status,
      isPublic: data.isPublic,
      isDefault: data.isDefault,
      isDefaultOnboarding: data.isDefaultOnboarding,
    },
  });
  return (
    <Form {...form}>
      <form
        className="space-y-2"
        action={(formData: FormData) => editPackageAction(formData, data.id)}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Name"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Type</FormLabel>
              <FormControl>
                <Input
                  placeholder="Type"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Description</FormLabel>
              <FormControl>
                <Input
                  placeholder="Description"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="maxStore"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Max Store</FormLabel>
              <FormControl>
                <Input
                  placeholder="Max Store"
                  type="number"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="maxCashier"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Max Cashier</FormLabel>
              <FormControl>
                <Input
                  placeholder="Max Cashier"
                  type="number"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="maxProduct"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Max Product</FormLabel>
              <FormControl>
                <Input
                  placeholder="Max Product"
                  type="number"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="maxVariant"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Max Variant</FormLabel>
              <FormControl>
                <Input
                  placeholder="Max Variant"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="expiredDays"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Expired Days</FormLabel>
              <FormControl>
                <Input
                  placeholder="Expired Days"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="expiredDaysDiscount"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">
                Expired Days Discount
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Expired Days Discount"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Price</FormLabel>
              <FormControl>
                <Input
                  placeholder="Price"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="priceDiscount"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Price Discount</FormLabel>
              <FormControl>
                <Input
                  placeholder="Price Discount"
                  {...field}
                  className="mt-2 laptop:mt-0"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Status</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  name="status"
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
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
          name="isDefault"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">
                As Default Package
              </FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name="isDefault"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isDefaultOnboarding"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">
                As Default Package Onboarding
              </FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name="isDefaultOnboarding"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isPublic"
          render={({ field }) => (
            <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
              <FormLabel className="laptop:w-[30%]">Public Package</FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name="isPublic"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <AlertDialogFooter className="mt-5">
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const EditPackageModal = ({ data }: { data: PackageType }) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={"sm"}>Edit</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{data.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to update {data.name} package
          </AlertDialogDescription>
        </AlertDialogHeader>

        <EditPackageForm data={data} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default EditPackageModal;
