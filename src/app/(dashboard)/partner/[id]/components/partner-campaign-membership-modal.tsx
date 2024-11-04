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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  partnerCampaignMembershipCustomNumberSchema,
  partnerCampaignMembershipQtySchema,
} from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import FileUploadDropzone from "@/components/ui/file-upload-dropzone";
import Link from "next/link";
import useActions from "./actions";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { useCurrentParams } from "@/hooks";

interface PartnerCampaignMembershipModalProps {
  partnerId: string;
  campaignId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();
  return (
    <AlertDialogAction
      type="submit"
      isLoading={pending}
      onClick={() => {
        currentParams.delete("isAddMembership");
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
        currentParams.delete("isAddMembership");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const QtyForm = ({
  partnerId,
  campaignId,
}: PartnerCampaignMembershipModalProps) => {
  const { generatePartnerMembershipActions } = useActions();
  const form = useForm<z.infer<typeof partnerCampaignMembershipQtySchema>>({
    resolver: zodResolver(partnerCampaignMembershipQtySchema),
    defaultValues: {
      qty: 0,
      physicalCard: false,
    },
  });
  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => {
          const data = {
            qty: formData.get("qty"),
            physicalCard: formData.get("physicalCard") == "on",
            type: "QTY",
          };

          generatePartnerMembershipActions(data, partnerId, campaignId);
        }}
        className="space-y-6"
      >
        <FormField
          control={form.control}
          name="qty"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Qty</FormLabel>
              <FormControl>
                <Input placeholder="Qty" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="physicalCard"
          render={({ field }) => (
            <FormItem className="flex gap-2 items-center">
              <FormLabel>Physical Card</FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name={field.name}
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

const CustomNumberForm = ({
  partnerId,
  campaignId,
}: PartnerCampaignMembershipModalProps) => {
  const { generatePartnerMembershipActions } = useActions();
  const [customNoUrl, setCustomNoUrl] = useState<string[]>([]);
  const form = useForm<
    z.infer<typeof partnerCampaignMembershipCustomNumberSchema>
  >({
    resolver: zodResolver(partnerCampaignMembershipCustomNumberSchema),
    defaultValues: {
      file: "",
      physicalCard: false,
    },
  });

  const handleSubmit = async (formData: FormData) => {
    await Promise.all(
      customNoUrl.map((url) => {
        const data = {
          type: "CUSTOM_NO",
          urlCustomNo: url,
          physicalCard: formData.get("physicalCard") == "on",
        };
        return generatePartnerMembershipActions(data, partnerId, campaignId);
      })
    );
  };
  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => handleSubmit(formData)}
        className="space-y-6"
      >
        <FormField
          control={form.control}
          name="file"
          render={() => (
            <FormItem>
              <FormLabel>File</FormLabel>
              <FormControl>
                <FileUploadDropzone
                  folder="custom_no"
                  onUploadedFile={(urls: string[]) => setCustomNoUrl(urls)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="physicalCard"
          render={({ field }) => (
            <FormItem className="flex gap-2 items-center">
              <FormLabel>Physical Card</FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name={field.name}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="w-full flex justify-center items-center">
          <Link
            href="https://cazh-cdn.sgp1.digitaloceanspaces.com/template_custom_number_membership.xls"
            className="text-text-link hover:underline text-sm"
            download
          >
            Download Template Custom Number
          </Link>
        </div>

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const PartnerCampaignMembershipModal = ({
  partnerId,
  campaignId,
}: PartnerCampaignMembershipModalProps) => {
  const { currentParams } = useCurrentParams();
  const tabs = [
    {
      key: "qty",
      label: "Qty",
      tabContent: <QtyForm {...{ partnerId, campaignId }} />,
    },
    {
      key: "customNumber",
      label: "Custom Number",
      tabContent: <CustomNumberForm {...{ partnerId, campaignId }} />,
    },
  ];

  return (
    <AlertDialog open={currentParams.has("isAddMembership")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Membership</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <div className="bg-background rounded-xl shadow">
          <Tabs defaultValue="qty">
            <TabsList>
              {tabs.map((tab) => (
                <TabsTrigger key={tab.key} value={tab.key}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <Separator className="my-1" />
            {tabs.map((tab) => (
              <TabsContent key={tab.key} value={tab.key}>
                {tab.tabContent}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default PartnerCampaignMembershipModal;
