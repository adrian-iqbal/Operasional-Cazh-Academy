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
import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { partnerCampaignWalletSchema } from "@/schemas";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useFormStatus } from "react-dom";
import { useCurrentParams } from "@/hooks";
import { CampaignWalletType } from "../campaign/[campaignId]/wallet/columns";
import useActions from "./actions";

interface PartnerCampaignWalletModalProps {
  item: CampaignWalletType;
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
        currentParams.delete("isAddWallet");
        currentParams.delete("selectedWallet");
        replace();
      }}
    >
      Save
    </AlertDialogAction>
  );
};

const CancelButton = () => {
  const { currentParams, replace } = useCurrentParams();

  const onCancel = () => {
    currentParams.delete("isAddWallet");
    currentParams.delete("selectedWallet");
    replace();
  };
  return <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>;
};

const PartnerCampaignWalletForm = ({
  item,
  campaignId,
}: PartnerCampaignWalletModalProps) => {
  const { addPartnerCampaignWalletAction, editPartnerCampaignWalletAction } =
    useActions();
  const { currentParams } = useCurrentParams();
  const isDetailWallet = currentParams.has("selectedWallet");
  const [expiredType, setExpiredType] = useState<string | null>(null);

  const form = useForm<z.infer<typeof partnerCampaignWalletSchema>>({
    resolver: zodResolver(partnerCampaignWalletSchema),
    defaultValues: {
      name: item.name ?? "",
      unit: item.unit ?? "",
      rate: item.rate ?? 0,
      autoShow: item.autoShow ?? false,
      isSuffixUnit: item.isSuffixUnit ?? false,
      expiredType: item.expiredType ?? "none",
      expiredDays: item.expiredDays ?? 0,
      status: item.status ?? "active",
    },
  });

  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => {
          if (isDetailWallet) {
            editPartnerCampaignWalletAction(
              formData,
              campaignId,
              item.id as string
            );
          } else {
            addPartnerCampaignWalletAction(formData, campaignId);
          }
        }}
        className="space-y-6"
      >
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
          name="unit"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Unit</FormLabel>
              <FormControl>
                <Input placeholder="Unit" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rate</FormLabel>
              <FormControl>
                <Input placeholder="Rate" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="autoShow"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <FormLabel>Auto Show</FormLabel>
              <FormControl>
                <Switch
                  name="autoShow"
                  onCheckedChange={field.onChange}
                  checked={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="isSuffixUnit"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <FormLabel>As Suffix Unit</FormLabel>
              <FormControl>
                <Switch
                  name="isSuffixUnit"
                  onCheckedChange={field.onChange}
                  checked={field.value}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="expiredType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expired Types</FormLabel>
              <FormControl>
                <Select
                  onValueChange={(value) => {
                    if (value === "none") {
                      setExpiredType(null);
                      form.setValue("expiredDays", 0);
                    }
                    setExpiredType(value);
                    field.onChange(value);
                  }}
                  value={field.value}
                  name="expiredType"
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue
                      placeholder={item.expiredType ?? "select expired type"}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Expired Type</SelectLabel>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {expiredType == "normal" ||
          (item.expiredType == "normal" && (
            <FormField
              control={form.control}
              name="expiredDays"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Expired Days</FormLabel>
                  <FormControl>
                    <Input placeholder="Expired Days" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}

        {isDetailWallet && (
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    name="status"
                  >
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder={"select expired type"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Status</SelectLabel>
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
        )}

        <AlertDialogFooter className="mt-4">
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const AddCampaignWalletModal = ({
  item,
  campaignId,
}: PartnerCampaignWalletModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddWallet")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Wallet</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <PartnerCampaignWalletForm {...{ item, campaignId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const DetailCampaignWalletModal = ({
  item,
  campaignId,
}: PartnerCampaignWalletModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("selectedWallet")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Detail Wallet</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <PartnerCampaignWalletForm {...{ item, campaignId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

const PartnerCampaignWalletModal = ({
  item,
  campaignId,
}: PartnerCampaignWalletModalProps) => {
  return (
    <>
      <AddCampaignWalletModal {...{ item, campaignId }} />
      <DetailCampaignWalletModal {...{ item, campaignId }} />
    </>
  );
};

export default PartnerCampaignWalletModal;
