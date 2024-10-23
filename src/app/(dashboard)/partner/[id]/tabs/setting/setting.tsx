"use client";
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
import { partnerSettingSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { PartnerSettingType } from "@/types/partner";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import useActions from "../../components/actions";

interface SettingPageProps {
  setting: PartnerSettingType;
  partnerId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <Button isLoading={pending}>Save</Button>;
};

const SettingForm = ({ setting, partnerId }: SettingPageProps) => {
  const { editPartnerSettingAction } = useActions();
  const form = useForm<z.infer<typeof partnerSettingSchema>>({
    resolver: zodResolver(partnerSettingSchema),
    defaultValues: {
      ...setting,
      collectionStore: "",
      campaignCustomer: "",
      secretKeyBilling: setting.secretKeyBilling ?? "",
      campaignBilling: "",
      invoiceTypeBilling: setting.invoiceTypeBilling ?? "",
      baseUrlBilling: setting.baseUrlBilling ?? "",
      tokenBilling: setting.tokenBilling ?? "",
      emailTemplateBilling: setting.emailTemplateBilling ?? "",
      emailTemplateCustomer: setting.emailTemplateCustomer ?? "",
      secretKeyCBS: setting.secretKeyCBS ?? "",
      baseUrlCBS: setting.baseUrlCBS ?? "",
      tokenCBS: setting.tokenCBS ?? "",
      cidBniDirect: setting.cidBniDirect ?? "",
      prefixBniDirect: setting.prefixBniDirect ?? "",
      secretKeyBniDirect: setting.secretKeyBniDirect ?? "",
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          editPartnerSettingAction(formData, partnerId)
        }
      >
        <section className="card-section">
          <p className="text-muted-foreground text-sm">Cards</p>
          <Separator className="my-2" />
          <div className="grid lg:grid-cols-3 gap-5">
            <FormField
              control={form.control}
              name="topupCardFeeType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topup Card Fee Type</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Fee Type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="PREPAID">PREPAID</SelectItem>
                        <SelectItem value="POSTPAID">POSTPAID</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="topupCardFeeModel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topup Card Fee Model</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Fee Model" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="FIX_PRICE">Fix Price</SelectItem>
                        <SelectItem value="PERCENT">Percentage</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="topupCardFeeAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Topup Card Fee Amount</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Topup Card Fee Amount"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="redeemCardFeeType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Redeem Card Fee Type</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Fee Type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="PREPAID">PREPAID</SelectItem>
                        <SelectItem value="POSTPAID">POSTPAID</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="redeemCardFeeModel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Redeem Card Fee Model</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Fee Model" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="FIX_PRICE">Fix Price</SelectItem>
                        <SelectItem value="PERCENT">Percentage</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="redeemCardFeeAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Redeem Card Fee Amount</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Redeem Card Fee Amount"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="featureCard"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>Feature Card</FormLabel>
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

        <section className="campaign-section">
          <p className="text-muted-foreground text-sm">Campaign</p>
          <Separator className="my-2" />
          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="campaignCustomerType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign Customer Type</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Customer Type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="PRE_CREATE">PRE CREATE</SelectItem>
                        <SelectItem value="POST_CREATE">POST CREATE</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="campaignCustomer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign Customer</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      {...field}
                      defaultValue="not set"
                    >
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Customer Type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="not set">Not Set</SelectItem>
                        {setting.campaignCustomer &&
                          setting.campaignCustomer?.map((campaign) => (
                            <SelectItem
                              key={campaign.id}
                              value={campaign.id as unknown as string}
                            >
                              {campaign.name}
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
              name="campaignBillingType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign Billing Type</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Billing Type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="PRE_CREATE">PRE CREATE</SelectItem>
                        <SelectItem value="POST_CREATE">POST CREATE</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="campaignBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign Billing</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      {...field}
                      defaultValue="not set"
                    >
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Billing Type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="not set">Not Set</SelectItem>
                        {setting.campaignBilling &&
                          setting.campaignBilling?.map((campaign) => (
                            <SelectItem
                              key={campaign.id}
                              value={campaign.id as unknown as string}
                            >
                              {campaign.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </section>

        <section className="fee-section">
          <p className="text-muted-foreground text-sm">Fee&apos;s</p>
          <Separator className="my-2" />

          <div className="grid lg:grid-cols-3 gap-5">
            <FormField
              control={form.control}
              name="sharingFeePpobPercent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sharing Fee PPOB (%)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Sharing Fee PPOB (%)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sharingFeeBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sharing Fee Billing (%)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Sharing Fee Billing (%)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeTransferBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Transfer Billing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Transfer Billing"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeOnlineBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Online Billing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Online Billing"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeDonationBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Donation Billing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Donation Billing"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeEwalletBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Ewallet Billing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Ewallet Billing"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeTopupCardQRISPercent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Topup Card Via QRIS (%)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Topup Card Via QRIS (%)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeTopupBillingQRISPercent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Tagihan Billing via QRIS (%)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Tagihan Billing via QRIS (%)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="posTopupCardFeeAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Topup Amount (Cazhpos)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Topup Amount (Cazhpos)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sharingFeePosTopupCard"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sharing Fee Topup Card (%)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Sharing Fee Topup Card (%)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="posRedeemCardFeeAmount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Redeem Amount (Cazhpos)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Redeem Amount (Cazhpos)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sharingFeePosRedeemCard"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sharing Fee Redeem Card (%)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Sharing Fee Redeem Card (%)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="commissionFee"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Commission Fee (%)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Comission Fee (%)"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeSavingsExternal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Saving External</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Saving External"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeSavingsInternal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee Saving Internal</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee Saving Internal"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </section>

        <section className="CBS-section">
          <p className="text-muted-foreground text-sm">CBS</p>
          <Separator className="my-2" />

          <div className="grid lg:grid-cols-3 gap-5">
            <FormField
              control={form.control}
              name="secretKeyCBS"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Secret Key CBS</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Secret Key CBS"
                      type="text"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="baseUrlCBS"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Base URL CBS</FormLabel>
                  <FormControl>
                    <Input placeholder="Base URL CBS" type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tokenCBS"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Token CBS</FormLabel>
                  <FormControl>
                    <Input placeholder="Token CBS" type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </section>

        <section className="BNI-section">
          <p className="text-muted-foreground text-sm">BNI</p>
          <Separator className="my-2" />

          <div className="grid lg:grid-cols-3 gap-5">
            <FormField
              control={form.control}
              name="cidBniDirect"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>CID BNI Direct</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="CID BNI Direct"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="prefixBniDirect"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prefix BNI Direct</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Prefix BNI Direct"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="secretKeyBniDirect"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Secret Key BNI Direct</FormLabel>
                  <FormControl>
                    <Input placeholder="Secret Key BNI Direct" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="feeBniDirect"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee BNI Direct</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee BNI Direct"
                      type="number"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="isBniDirect"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>BNI Direct</FormLabel>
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

        <section className="BSI-section">
          <p className="text-muted-foreground text-sm">BNI</p>
          <Separator className="my-2" />

          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="feeBsiDirect"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee BSI Direct</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Fee BSI Direct" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="isBsiDirect"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>BSI Direct</FormLabel>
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

        <section className="other-section">
          <p className="text-muted-foreground text-sm">Other&apos;s</p>
          <Separator className="my-2" />
          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="collectionStore"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Store Collection Profit</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Store" />
                      </SelectTrigger>

                      <SelectContent>
                        {setting.collectionStore?.map((store) => (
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
              name="defaultPaymentType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Default Payment Type</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} {...field}>
                      <SelectTrigger className="bg-transparent">
                        <SelectValue placeholder="Select Store" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="card">Card</SelectItem>
                        <SelectItem value="credit">Credit</SelectItem>
                        <SelectItem value="debit">Debit</SelectItem>
                        <SelectItem value="paylater">PayLater</SelectItem>
                        <SelectItem value="gopay">GoPay</SelectItem>
                        <SelectItem value="gofood">GoFood</SelectItem>
                        <SelectItem value="grabfood">GrabFood</SelectItem>
                        <SelectItem value="ovo">OVO</SelectItem>
                        <SelectItem value="GOPAYQRIS">GOPAYQRIS</SelectItem>
                        <SelectItem value="OVOQRIS">OVOQRIS</SelectItem>
                        <SelectItem value="LINKAJAQRIS">LINKAJAQRIS</SelectItem>
                        <SelectItem value="DANAQRIS">DANAQRIS</SelectItem>
                        <SelectItem value="SHOPEEQRIS">SHOPEEQRIS</SelectItem>
                        <SelectItem value="QRSTOREQRIS">QRSTOREQRIS</SelectItem>
                        <SelectItem value="bank_transfer">
                          Bank Transfer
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
              name="secretKeyBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Secret Key Billing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Secret Key Billing"
                      type="text"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="invoiceTypeBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Invoice Type Billing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Invoice Type Billing"
                      type="text"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="baseUrlBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Base URL Billing</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Base URL Billing"
                      type="text"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="tokenBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Token Billing</FormLabel>
                  <FormControl>
                    <Input placeholder="Token Billing" type="text" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="emailTemplateCustomer"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Template Merchant New Customer</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Email Template Merchant New Customer"
                      type="text"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="emailTemplateBilling"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Template Billing New Customer</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Email Template Billing New Customer"
                      type="text"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="globalCustomer"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>Global Customer</FormLabel>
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
            <FormField
              control={form.control}
              name="pinMembershipCard"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>PIN Membership Card</FormLabel>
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
            <FormField
              control={form.control}
              name="allowMinusStockOrder"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>Allow Minus Stock</FormLabel>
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
            <FormField
              control={form.control}
              name="installmentInvoiceBilling"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>Cicilan Tagihan Billing</FormLabel>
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
            <FormField
              control={form.control}
              name="activateCashPaymentBilling"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>Pembayaran Tunai</FormLabel>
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
            <FormField
              control={form.control}
              name="enableWithdrawPosLite"
              render={({ field }) => (
                <FormItem className="flex justify-between items-center">
                  <FormLabel>Withdraw Kartu di PosLite</FormLabel>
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

        <div className="flex justify-end gap-2 mt-5">
          <SubmitButton />
        </div>
      </form>
    </Form>
  );
};

const SettingPage = ({ setting, partnerId }: SettingPageProps) => {
  return (
    <Card className="bg-transparent">
      <CardHeader>
        <CardTitle>Settings</CardTitle>
        <CardDescription>
          Fill up this form to update partner settings
        </CardDescription>
      </CardHeader>

      <CardContent>
        <SettingForm {...{ setting, partnerId }} />
      </CardContent>
    </Card>
  );
};

export default SettingPage;
