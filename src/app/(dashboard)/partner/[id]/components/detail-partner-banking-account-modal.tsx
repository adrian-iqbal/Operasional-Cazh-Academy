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
import { BankType, PartnerBankingAccountType } from "@/types/partner";
import { Button } from "@/components/ui/button";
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
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { Pencil } from "@phosphor-icons/react/dist/ssr";

interface DetailPartnerBankingAccountModalProps {
  bankingAccount: PartnerBankingAccountType;
  disburseBank: BankType[];
  partnerId: string;
}

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const EditPartnerBankingAccountForm = ({
  bankingAccount,
  disburseBank,
  partnerId,
}: DetailPartnerBankingAccountModalProps) => {
  const { editPartnerBankingAccountAction } = useActions();
  const [bank, setBank] = useState<BankType>(
    disburseBank.find((bank) => bank.code === bankingAccount.bankCode) ||
      disburseBank[0]
  );
  const form = useForm<z.infer<typeof partnerBankingAccountSchema>>({
    resolver: zodResolver(partnerBankingAccountSchema),
    defaultValues: bankingAccount,
  });

  return (
    <Form {...form}>
      <form
        className="space-y-4"
        action={(formData: FormData) =>
          editPartnerBankingAccountAction(
            formData,
            partnerId,
            bankingAccount.id,
            bank
          )
        }
      >
        <FormField
          control={form.control}
          name="default"
          render={({ field }) => (
            <FormItem className="flex justify-between items-center">
              <FormLabel>Default</FormLabel>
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
          render={({ field }) => (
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
                  {...field}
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

const DetailPartnerBankingAccountModal = ({
  bankingAccount,
  disburseBank,
  partnerId,
}: DetailPartnerBankingAccountModalProps) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size={"sm"}>
          <Pencil />
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {bankingAccount.accountHolderName}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {bankingAccount.bank} - {bankingAccount.accountNumber}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <EditPartnerBankingAccountForm
          {...{ bankingAccount, disburseBank, partnerId }}
        />
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DetailPartnerBankingAccountModal;
