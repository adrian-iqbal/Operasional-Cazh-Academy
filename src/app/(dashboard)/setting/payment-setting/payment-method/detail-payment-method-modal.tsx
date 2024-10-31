import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { PaymentMethodType, VendorType } from "@/types/payment-setting";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { paymentMethodSchema } from "@/schemas";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FileUploadDropzone from "@/components/ui/file-upload-dropzone";
import { useState } from "react";
import {
  MultiSelector,
  MultiSelectorContent,
  MultiSelectorInput,
  MultiSelectorItem,
  MultiSelectorList,
  MultiSelectorTrigger,
} from "@/components/ui/extension/multi-select";
import { useFormStatus } from "react-dom";
import useActions from "./actions";
import { paymentMethodTypes } from "@/constants/payment-method-types";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

interface DetailPaymentMethodModalProps {
  paymentMethod: PaymentMethodType;
  vendors: VendorType[];
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const DetailPaymentMethodForm = ({
  paymentMethod,
  vendors,
}: DetailPaymentMethodModalProps) => {
  const [logo, setLogo] = useState<string>(paymentMethod.logo);
  const [vendor, setVendor] = useState<VendorType[]>(paymentMethod.vendors);

  const { editPaymentMethodAction } = useActions();
  const form = useForm<z.infer<typeof paymentMethodSchema>>({
    resolver: zodResolver(paymentMethodSchema),
    defaultValues: {
      name: paymentMethod.name,
      code: paymentMethod.code,
      type: paymentMethod.type,
      status: paymentMethod.status,
      logo,
      vendorIds: paymentMethod.vendors.map((vendor) => vendor.id),
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          editPaymentMethodAction(
            formData,
            vendor.map((item) => item.id),
            logo,
            paymentMethod.id
          )
        }
      >
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Code</FormLabel>
              <FormControl>
                <Input placeholder="Code" {...field} />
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
                <Input placeholder="name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>

                  <SelectContent>
                    {paymentMethodTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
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
          name="logo"
          render={() => (
            <FormItem>
              <FormLabel>Logo</FormLabel>
              <FormControl>
                <FileUploadDropzone
                  folder="partner"
                  onUploadedFile={(urls: string[]) => setLogo(urls[0])}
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
            <FormItem>
              <FormLabel>Status</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select status" />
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
          name="vendorIds"
          render={() => (
            <FormItem>
              <FormLabel>Vendors</FormLabel>
              <FormControl>
                <MultiSelector
                  values={vendor.map((vendor) => vendor.name)}
                  onValuesChange={(values) => {
                    setVendor(
                      vendors.filter((vendor) => values.includes(vendor.name))
                    );
                  }}
                  loop
                  className="w-full"
                >
                  <MultiSelectorTrigger>
                    <MultiSelectorInput placeholder="Select Vendors" />
                  </MultiSelectorTrigger>
                  <MultiSelectorContent>
                    <MultiSelectorList>
                      {vendors.map((vendor) => (
                        <MultiSelectorItem key={vendor.id} value={vendor.name}>
                          {vendor.name}
                        </MultiSelectorItem>
                      ))}
                    </MultiSelectorList>
                  </MultiSelectorContent>
                </MultiSelector>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const DetailPaymentMethodModal = ({
  paymentMethod,
  vendors,
}: DetailPaymentMethodModalProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={"sm"}>
          <Pencil />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{paymentMethod.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to edit {paymentMethod.name}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <DetailPaymentMethodForm {...{ paymentMethod, vendors }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DetailPaymentMethodModal;
