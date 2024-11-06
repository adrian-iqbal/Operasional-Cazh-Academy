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
import { useFormStatus } from "react-dom";
import CodeEditor from "@/components/ui/code-editor";
import useActions from "./actions";
import { useState } from "react";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

interface DetailVendorModalProps {
  vendor: VendorType;
  partnerId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const DetailVendorForm = ({ vendor, partnerId }: DetailVendorModalProps) => {
  const { editPartnerVendorAction } = useActions();

  const [settings, setSettings] = useState<string>(
    JSON.stringify(vendor.settings, null, 2)
  );

  const [logo] = useState<string>(vendor.logo ?? "");

  const form = useForm<z.infer<typeof vendorSchema>>({
    resolver: zodResolver(vendorSchema),
    defaultValues: {
      settings,
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={() =>
          editPartnerVendorAction(
            logo,
            settings,
            partnerId,
            vendor.id as string
          )
        }
      >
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

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const DetailVendorModal = ({ vendor, partnerId }: DetailVendorModalProps) => {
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

        <DetailVendorForm {...{ vendor, partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DetailVendorModal;
