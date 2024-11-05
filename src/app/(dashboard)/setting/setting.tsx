"use client";
import { InfoType } from "@/types/general";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { infoSchema } from "@/schemas/general-schema";
import { Input } from "@/components/ui/input";
import { UseFormReturn } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import smsVendors from "@/constants/sms-vendor";
import qrisVendors from "@/constants/qris-vendor";
import {
  MultiSelector,
  MultiSelectorContent,
  MultiSelectorInput,
  MultiSelectorItem,
  MultiSelectorList,
  MultiSelectorTrigger,
} from "@/components/ui/extension/multi-select";
import useActions from "./actions";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";

interface SettingProps {
  info: InfoType;
  form: UseFormReturn<z.infer<typeof infoSchema>>;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" isLoading={pending}>
      Save
    </Button>
  );
};

const FeeSection = ({ form }: SettingProps) => {
  return (
    <section>
      <h3 className="text-muted-foreground">Fee&apos;s</h3>
      <Separator className="my-2" />

      <div className="grid lg:grid-cols-3 gap-5">
        <FormField
          control={form.control}
          name="withdrawBankFee"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Withdraw Bank Fee</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Withdraw Bank Fee"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="feeTopupCazhboxViaVA"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee Topup Cazhbox Via Virtual Account</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Fee Topup Cazhbox Via Virtual Account"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="feeTopupCazhboxViaQRISPercent"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee Topup Cazhbox Via QRIS (%)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Fee Topup Cazhbox Via QRIS (%)"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="feeTopupCardViaDanaPercent"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee Topup Card Via Dana Native (%)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Fee Topup Card Via Dana Native (%)"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="feeTransferCazhbox"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee Transfer Cazhbox</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Fee Transfer Cazhbox"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="feeDisbursementDana"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee Disbursement Dana Native</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Fee Disbursement Dana Native"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </section>
  );
};

const MDRSection = ({ form }: SettingProps) => {
  return (
    <section className="mt-5">
      <h3 className="text-muted-foreground">MDR&apos;s</h3>
      <Separator className="my-2" />

      <div className="grid lg:grid-cols-2 gap-5">
        <FormField
          control={form.control}
          name="mdrGOPAYBasic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR GOPAY Basic User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR GOPAY Basic User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mdrGOPAYPaid"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR GOPAY Paid User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR GOPAY Paid User
"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mdrOVOBasic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR OVO Basic User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR OVO Basic User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mdrOVOPaid"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR OVO Paid User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR OVO Paid User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mdrLINKAJABasic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR LinkAja Basic User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR LinkAja Basic User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mdrLINKAJAPaid"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR LinkAja Paid User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR LinkAja Paid User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="mdrDANABasic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR Dana Basic User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR Dana Basic User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mdrDANAPaid"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR Dana Paid User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR Dana Paid User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="mdrSHOPEEBasic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR Shopee Basic User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR Shopee Basic User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="mdrSHOPEEPaid"
          render={({ field }) => (
            <FormItem>
              <FormLabel>MDR Shopee Paid User</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="MDR Shopee Paid User"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </section>
  );
};

const OtherSection = ({ form }: SettingProps) => {
  return (
    <section className="mt-5">
      <h3 className="text-muted-foreground">Other&apos;s</h3>
      <Separator className="my-2" />

      <div className="grid lg:grid-cols-3 gap-5">
        <FormField
          control={form.control}
          name="minimumWithdrawCazhboxPartner"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Minimum Withdraw Cazhbox Partner</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Minimum Withdraw Cazhbox Partner"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="minimumTopupPartnerCard"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Minimum Topup Partner Card</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Minimum Topup Partner Card"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="footerPrinter"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Footer Printer</FormLabel>
              <FormControl>
                <Input placeholder="Footer Printer" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="tolerancePackageExpiredDays"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tolerance Package Expired Days</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Tolerance Package Expired Days"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="commisionInvitationPartnerFromPartner"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Commision Invitation Partner from partner</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Commision Invitation Partner from partner"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="minimumTopupCazhboxViaVA"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Minimum Topup Cazhbox Via Virtual Account</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Minimum Topup Cazhbox Via Virtual Account"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="smsVendor"
          render={({ field }) => (
            <FormItem>
              <FormLabel>SMS Vendor</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder={"Select vendor SMS"} />
                  </SelectTrigger>

                  <SelectContent>
                    {smsVendors.map((vendor) => (
                      <SelectItem key={vendor.value} value={vendor.value}>
                        {vendor.label}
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
          name="qrisVendor"
          render={({ field }) => (
            <FormItem>
              <FormLabel>QRIS Vendor</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder={"Select QRIS Vendor"} />
                  </SelectTrigger>

                  <SelectContent>
                    {qrisVendors.map((vendor) => (
                      <SelectItem key={vendor.value} value={vendor.value}>
                        {vendor.label}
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
          name="whatsappVendor"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Whatsapp Provider</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder={"Select Whatsapp Provider"} />
                  </SelectTrigger>

                  <SelectContent>
                    {[
                      {
                        label: "Wabot Cazh",
                        value: "WABOT_CAZH",
                      },
                      {
                        label: "Qontak API",
                        value: "qontak-api",
                      },
                    ].map((vendor) => (
                      <SelectItem key={vendor.value} value={vendor.value}>
                        {vendor.label}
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
          name="defaultOTP"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Default OTP</FormLabel>
              <FormControl>
                <Input placeholder="Default OTP" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="expiredQRIS"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expired QRIS (in minute)</FormLabel>
              <FormControl>
                <Input
                  type="number"
                  placeholder="Expired QRIS (in minute)"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="showAdsForFreeUser"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between">
              <FormLabel>Show Ads For Free User</FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value}
                  name={field.name}
                  ref={field.ref}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </section>
  );
};

const MultiSelectSection = ({
  info,
  form,
  availableEwallet,
  setAvailableEwallet,
  availableVa,
  setAvailableVa,
  menuPPOB,
  setMenuPPOB,
}: {
  info: InfoType;
  form: UseFormReturn<z.infer<typeof infoSchema>>;
  availableVa: string[];
  setAvailableVa: (value: string[]) => void;
  availableEwallet: string[];
  setAvailableEwallet: (value: string[]) => void;
  menuPPOB: { label: string; status: boolean }[];
  setMenuPPOB: (value: { label: string; status: boolean }[]) => void;
}) => {
  return (
    <section className="mt-5 mb-5">
      <h3 className="text-muted-foreground">Multi Select</h3>
      <Separator className="my-2" />

      <div className="grid lg:grid-cols-3 gap-5">
        <FormField
          control={form.control}
          name="availableVa"
          render={() => (
            <FormItem>
              <FormLabel>Available Virtual Account</FormLabel>
              <FormControl>
                <MultiSelector
                  onValuesChange={(values) => setAvailableVa(values)}
                  values={availableVa}
                >
                  <MultiSelectorTrigger>
                    <MultiSelectorInput placeholder="Select available VA" />
                  </MultiSelectorTrigger>
                  <MultiSelectorContent>
                    <MultiSelectorList>
                      {info.setting.availableVa.map((va) => (
                        <MultiSelectorItem key={va} value={va}>
                          {va}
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
        <FormField
          control={form.control}
          name="availableEwallet"
          render={() => (
            <FormItem>
              <FormLabel>Available Ewallet</FormLabel>
              <FormControl>
                <MultiSelector
                  onValuesChange={(values) => setAvailableEwallet(values)}
                  values={availableEwallet}
                >
                  <MultiSelectorTrigger>
                    <MultiSelectorInput placeholder="Select available Ewallet" />
                  </MultiSelectorTrigger>
                  <MultiSelectorContent>
                    <MultiSelectorList>
                      {info.setting.availableEwallet.map((wallet) => (
                        <MultiSelectorItem key={wallet} value={wallet}>
                          {wallet}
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
        <FormField
          control={form.control}
          name="menuPPOB"
          render={() => (
            <FormItem>
              <FormLabel>Menu PPOB</FormLabel>
              <FormControl>
                <MultiSelector
                  onValuesChange={(values) =>
                    setMenuPPOB(
                      values.map((value) => ({ label: value, status: true }))
                    )
                  }
                  values={menuPPOB.map((menu) => menu.label)}
                >
                  <MultiSelectorTrigger>
                    <MultiSelectorInput placeholder="Select Menu PPOB" />
                  </MultiSelectorTrigger>
                  <MultiSelectorContent>
                    <MultiSelectorList>
                      {info.setting.menuPPOB.map((menu) => (
                        <MultiSelectorItem key={menu.label} value={menu.label}>
                          {menu.label}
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
      </div>
    </section>
  );
};

const Setting = ({ info }: { info: InfoType }) => {
  const { editSettingAction } = useActions();
  const [availableVa, setAvailableVa] = useState<string[]>(
    info.setting.availableVa ?? []
  );
  const [availableEwallet, setAvailableEwallet] = useState<string[]>(
    info.setting.availableEwallet ?? []
  );
  const [menuPPOB, setMenuPPOB] = useState<
    { label: string; status: boolean }[]
  >(info.setting.menuPPOB ?? []);
  const form = useForm<z.infer<typeof infoSchema>>({
    resolver: zodResolver(infoSchema),
    defaultValues: info.setting,
  });

  return (
    <Card className="bg-transparent">
      <CardHeader>
        <CardTitle>Global Setting</CardTitle>
        <CardDescription>
          Please fill up this form to update global setting
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form
            action={(formData: FormData) =>
              editSettingAction(
                formData,
                availableVa,
                availableEwallet,
                menuPPOB
              )
            }
          >
            <FeeSection {...{ info, form }} />
            <MDRSection {...{ info, form }} />
            <OtherSection {...{ info, form }} />
            <MultiSelectSection
              {...{
                info,
                form,
                availableEwallet,
                setAvailableEwallet,
                availableVa,
                setAvailableVa,
                menuPPOB,
                setMenuPPOB,
              }}
            />

            <div className="w-full flex justify-end mt-10">
              <SubmitButton />
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default Setting;
