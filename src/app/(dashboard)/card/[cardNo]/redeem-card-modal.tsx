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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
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
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { redeemSchema } from "@/schemas";
import { CardType } from "@/types/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useFormStatus } from "react-dom";
import useActions from "./actions";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const RedeemCardModal = ({ card }: { card: CardType }) => {
  const { redeemAction } = useActions();
  const form = useForm<z.infer<typeof redeemSchema>>({
    resolver: zodResolver(redeemSchema),
    defaultValues: {
      walletRedeem: "",
      amountRedeem: "",
    },
  });
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Redeem</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Redeem Card</AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
        </AlertDialogHeader>

        <Form {...form}>
          <form action={redeemAction} className="space-y-6">
            <FormItem>
              <FormLabel>Source of funds</FormLabel>
              <FormControl>
                <Input
                  placeholder="Source of funds"
                  value={"Cazhbox Rp250.000.000"}
                  disabled
                />
              </FormControl>
              <FormMessage />
            </FormItem>

            <FormField
              control={form.control}
              name="walletRedeem"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Wallet Redeem</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      name="walletRedeem"
                      value={field.value}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select wallet" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {card.data.Wallets.map((wallet) => (
                            <SelectItem
                              key={wallet.id}
                              value={wallet.id.toString()}
                            >
                              {wallet.CampaignWallet.name}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amountRedeem"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount Redeem</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Amount Redeem"
                      type="number"
                      {...field}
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
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default RedeemCardModal;
