"use client";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { PaymentMethodType } from "@/types/payment-setting";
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
import { transactionSchema } from "@/schemas";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useFormStatus } from "react-dom";
import useActions from "./actions";
import { useCurrentParams } from "@/hooks";
import { Switch } from "@/components/ui/switch";

interface AddTransactionModalProps {
  paymentMethods: PaymentMethodType[];
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        currentParams.delete("isAddTransaction");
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
        currentParams.delete("isAddTransaction");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const AddTransactionForm = ({ paymentMethods }: AddTransactionModalProps) => {
  const { addTransactionAction } = useActions();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>();
  const form = useForm<z.infer<typeof transactionSchema>>({
    defaultValues: {
      type: "",
      paymentMethodId: "",
      paymentVendorId: "",
      sequence: 1,
      minimumAmount: 0,
      fee: 0,
      feeModel: "",
      status: "active",
      paymentLink: false,
    },
  });

  const transactionType = [
    {
      label: "Package Payment",
      value: "package_payment",
    },
    {
      label: "Extend Package",
      value: "extend_package",
    },
    {
      label: "Topup Cazhpoin",
      value: "topup_cazhpoin",
    },
    {
      label: "Topup Card",
      value: "topup_card",
    },
    {
      label: "Deposit Saving",
      value: "deposit_saving",
    },
    {
      label: "Donation",
      value: "donation",
    },
    {
      label: "Invoice",
      value: "invoice",
    },
  ];

  return (
    <Form {...form}>
      <form className="space-y-4" action={addTransactionAction}>
        <FormField
          control={form.control}
          name="sequence"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Sequence</FormLabel>
              <FormControl>
                <Input placeholder="Sequence" type="number" {...field} />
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
                    {transactionType.map((type) => (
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
          name="paymentMethodId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Payment Method</FormLabel>
              <FormControl>
                <Select
                  onValueChange={(value) => {
                    const selectedPaymentMethod = paymentMethods.find(
                      (method) => method.id === value
                    ) as PaymentMethodType;

                    setPaymentMethod(selectedPaymentMethod);
                    field.onChange(value);
                  }}
                  {...field}
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select Payment Method" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map((method) => (
                      <SelectItem key={method.id} value={method.id}>
                        {method.name}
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
          name="paymentVendorId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Payment Vendor</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select Vendor" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethod &&
                      paymentMethod.vendors.map((vendor) => (
                        <SelectItem key={vendor.id} value={vendor.id}>
                          {vendor.name}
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
          name="minimumAmount"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Minimum Amount</FormLabel>
              <FormControl>
                <Input placeholder="Minimum Amount" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="feeModel"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee Model</FormLabel>
              <FormControl>
                <Select onValueChange={field.onChange} {...field}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Select Fee Model" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fix_price">Fix Price</SelectItem>
                    <SelectItem value="percent">Percent</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="fee"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Fee</FormLabel>
              <FormControl>
                <Input placeholder="Fee" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="instructionLink"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Instruction Link</FormLabel>
              <FormControl>
                <Input placeholder="Instruction Link" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="paymentLink"
          render={({ field }) => (
            <FormItem className="flex gap-2 items-center">
              <FormLabel>Payment Link</FormLabel>
              <FormControl>
                <Switch
                  onCheckedChange={field.onChange}
                  checked={field.value as unknown as boolean}
                  name="paymentLink"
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
                    <SelectValue placeholder="Select Status" />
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

        <AlertDialogFooter>
          <CancelButton />
          <SubmitButton />
        </AlertDialogFooter>
      </form>
    </Form>
  );
};

const AddTransactionModal = ({ paymentMethods }: AddTransactionModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddTransaction")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Transaction Setting</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to add an transaction
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AddTransactionForm {...{ paymentMethods }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default AddTransactionModal;
