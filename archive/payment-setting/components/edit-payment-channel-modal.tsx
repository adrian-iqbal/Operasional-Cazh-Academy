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
import { PaymentChannelType } from "@/types/payment-setting";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormItem,
  FormField,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useFormStatus } from "react-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { paymentChannelSchema } from "@/schemas";
import { useForm } from "react-hook-form";
import useActions from "./action";

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <AlertDialogAction isLoading={pending}>Save</AlertDialogAction>;
};

const CancelButton = () => {
  return <AlertDialogCancel>Cancel</AlertDialogCancel>;
};

const EditPaymentChannelModal = ({
  payment,
}: {
  payment: PaymentChannelType;
}) => {
  const { updatePaymentSettingAction } = useActions();
  const form = useForm<z.infer<typeof paymentChannelSchema>>({
    resolver: zodResolver(paymentChannelSchema),
    defaultValues: {
      instructionLink: payment.instructionLink ?? "",
      feeModel: payment.feeModel,
      vendor: payment.vendor,
      status: payment.status,
      minimumAmount: payment.minimumAmount,
      sequence: payment.sequence,
      fee: payment.fee,
    },
  });
  return (
    <AlertDialog>
      <AlertDialogTrigger>
        <Button>Edit</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{payment.name}</AlertDialogTitle>
          <AlertDialogDescription>
            Editing {payment.name}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Form {...form}>
          <form
            action={(formData: FormData) =>
              updatePaymentSettingAction(formData, payment.id)
            }
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="instructionLink"
              render={({ field }) => (
                <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
                  <FormLabel className="laptop:w-[30%]">
                    {payment.instructionLink ? (
                      <Link
                        href={payment.instructionLink}
                        target={"__blank"}
                        className="text-text-link"
                      >
                        Instruction Link
                      </Link>
                    ) : (
                      "Instruction Link"
                    )}
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Instruction Link"
                      {...field}
                      className="mt-2 laptop:mt-0"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="feeModel"
              render={({ field }) => (
                <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
                  <FormLabel className="laptop:w-[30%]">Fee Model</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      name="feeModel"
                    >
                      <SelectTrigger className="bg-background mt-2 laptop:mt-0">
                        <SelectValue placeholder="Select Fee Model" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectGroup title="Fee Model">
                          <SelectItem value="FIX_PRICE">Fix Price</SelectItem>
                          <SelectItem value="PERCENT">Percentage</SelectItem>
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
              name="vendor"
              render={({ field }) => (
                <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
                  <FormLabel className="laptop:w-[30%]">Vendor</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      name="vendor"
                    >
                      <SelectTrigger className="bg-background mt-2 laptop:mt-0">
                        <SelectValue placeholder="Select Vendor" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectGroup title="Vendor">
                          {payment.availableVendor.map((vendor) => (
                            <SelectItem key={vendor} value={vendor}>
                              {vendor}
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
              name="status"
              render={({ field }) => (
                <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
                  <FormLabel className="laptop:w-[30%]">Status</FormLabel>
                  <FormControl>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      name="status"
                    >
                      <SelectTrigger className="bg-background mt-2 laptop:mt-0">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectGroup title="Status">
                          {["active", "inactive"].map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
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
              name="minimumAmount"
              render={({ field }) => (
                <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
                  <FormLabel className="laptop:w-[30%]">
                    Minimum Amount
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Minimum Amount"
                      type="number"
                      {...field}
                      className="mt-2 laptop:mt-0"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sequence"
              render={({ field }) => (
                <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
                  <FormLabel className="laptop:w-[30%]">Sequence</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Sequence"
                      type="number"
                      {...field}
                      className="mt-2 laptop:mt-0"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="fee"
              render={({ field }) => (
                <FormItem className="flex flex-col laptop:flex-row laptop:items-center">
                  <FormLabel className="laptop:w-[30%]">Fee</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Fee"
                      type="number"
                      {...field}
                      className="mt-2 laptop:mt-0"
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

export default EditPaymentChannelModal;
