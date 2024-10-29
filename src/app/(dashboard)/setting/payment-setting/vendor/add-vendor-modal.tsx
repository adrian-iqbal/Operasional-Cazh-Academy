"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { vendorSchema } from "@/schemas/payment-setting-schema";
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
import { useCurrentParams } from "@/hooks";

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();
  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        currentParams.delete("isAddVendor");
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
        currentParams.delete("isAddVendor");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const AddVendorForm = () => {
  const [settings, setSettings] = useState<string>("");
  const [logo, setLogo] = useState<string>();
  const { addVendorAction } = useActions();

  const form = useForm<z.infer<typeof vendorSchema>>({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      name: "",
      type: "",
      status: "",
      settings,
      logo,
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          addVendorAction(formData, settings, logo as string)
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

const AddVendorModal = () => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddVendor")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Vendor</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to add a vendor
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AddVendorForm />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AddVendorModal;
