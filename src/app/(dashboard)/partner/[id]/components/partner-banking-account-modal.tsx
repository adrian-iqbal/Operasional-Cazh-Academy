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
import { BankType } from "@/types/partner";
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
import { partnerBankingAccountSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useFormStatus } from "react-dom";
import useActions from "./actions";
import { useState } from "react";
import { useCurrentParams } from "@/hooks";

interface PartnerBankingAccountModalProps {
  disburseBank: BankType[];
  partnerId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();
  const { currentParams, replace } = useCurrentParams();

  return (
    <AlertDialogAction
      isLoading={pending}
      onClick={() => {
        currentParams.delete("isAddBankingAccount");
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
        currentParams.delete("isAddBankingAccount");
        replace();
      }}
    >
      Cancel
    </AlertDialogCancel>
  );
};

const AddPartnerBankingAccount = ({
  disburseBank,
  partnerId,
}: PartnerBankingAccountModalProps) => {
  const { addPartnerBankingAccountAction } = useActions();
  const [bank, setBank] = useState<BankType>(disburseBank[0]);
  const form = useForm<z.infer<typeof partnerBankingAccountSchema>>({
    resolver: zodResolver(partnerBankingAccountSchema),
    defaultValues: {
      accountHolderName: "",
      accountNumber: "",
      default: true,
    },
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          addPartnerBankingAccountAction(formData, partnerId, bank)
        }
      >
        <FormField
          control={form.control}
          name="accountHolderName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nama Rekening</FormLabel>
              <FormControl>
                <Input placeholder="Nama Rekening" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="accountNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nomor Rekening</FormLabel>
              <FormControl>
                <Input placeholder="Nomor Rekening" type="number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bankCode"
          render={() => (
            <FormItem>
              <FormLabel>Bank</FormLabel>
              <FormControl>
                <Select
                  onValueChange={(value) => {
                    const selectedBank = disburseBank.find(
                      (bank) => bank.code == value
                    );
                    if (selectedBank) setBank(selectedBank);
                  }}
                  value={bank.code}
                >
                  <SelectTrigger className="bg-inherit">
                    <SelectValue placeholder={"Select a bank"} />
                  </SelectTrigger>

                  <SelectContent>
                    {disburseBank.map((bank) => (
                      <SelectItem key={bank.code} value={bank.code}>
                        {bank.name}
                      </SelectItem>
                    ))}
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

const PartnerBankingAccountModal = ({
  disburseBank,
  partnerId,
}: PartnerBankingAccountModalProps) => {
  const { currentParams } = useCurrentParams();
  return (
    <AlertDialog open={currentParams.has("isAddBankingAccount")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Add Banking Account</AlertDialogTitle>
          <AlertDialogDescription>
            Please fill up this form to add a new banking account.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AddPartnerBankingAccount {...{ disburseBank, partnerId }} />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default PartnerBankingAccountModal;
