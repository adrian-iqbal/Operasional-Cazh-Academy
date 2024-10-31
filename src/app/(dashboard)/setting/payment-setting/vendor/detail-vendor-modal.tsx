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
import { VendorType } from "@/types/payment-setting";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { vendorSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useFormStatus } from "react-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import CodeEditor from "@/components/ui/code-editor";
import useActions from "./actions";
import { useState } from "react";
import FileUploadDropzone from "@/components/ui/file-upload-dropzone";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

interface DetailVendorModalProps {
  vendor: VendorType;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const DetailVendorForm = ({ vendor }: DetailVendorModalProps) => {
  const {
    editVendorAction,
  }: {
    editVendorAction: (
      formData: FormData,
      settings: string,
      logo: string,
      vendorId: string
    ) => void;
  } = useActions();

  const [settings, setSettings] = useState<string>(
    JSON.stringify(vendor.settings, null, 2)
  );
  const [logo, setLogo] = useState<string>(vendor.logo);

  const form = useForm<z.infer<typeof vendorSchema>>({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      name: vendor.name,
      type: vendor.type,
      status: vendor.status,
      settings,
      logo,
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          editVendorAction(formData, settings, logo, vendor.id)
        }
      >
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
                    <SelectItem value="direct_bank">Direct Bank</SelectItem>
                    <SelectItem value="payment_gateway">
                      Payment Gateway
                    </SelectItem>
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
          name="settings"
          render={() => (
            <FormItem>
              <FormLabel>Settings</FormLabel>
              <FormControl>
                <CodeEditor
                  onChange={(value) => setSettings(value)}
                  language="json"
                  initialCode={settings}
                />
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

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const DetailVendorModal = ({ vendor }: DetailVendorModalProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button size={"sm"}>
          <Pencil />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{vendor.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to edit {vendor.name}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <DetailVendorForm {...{ vendor }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DetailVendorModal;
