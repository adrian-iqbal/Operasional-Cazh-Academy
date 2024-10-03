'use client';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PaymentChannelType } from '@/types/payment-setting';
import {
  Form,
  FormControl,
  FormItem,
  FormField,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { paymentChannelSchema } from '@/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import useActions from './action';

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return <Button isLoading={pending}>Save</Button>;
};
const DetailPaymentChannel = ({ payment }: { payment: PaymentChannelType }) => {
  const { updatePaymentSettingAction } = useActions();
  const form = useForm<z.infer<typeof paymentChannelSchema>>({
    resolver: zodResolver(paymentChannelSchema),
    defaultValues: {
      instructionLink: payment.instructionLink ?? '',
      feeModel: payment.feeModel,
      vendor: payment.vendor,
      status: payment.status,
      minimumAmount: payment.minimumAmount,
      sequence: payment.sequence,
      fee: payment.fee,
    },
  });
  return (
    <>
      <p className="font-semibold">{payment.name}</p>
      <Separator className="my-2" />
      <Form {...form}>
        <form
          action={(formData: FormData) =>
            updatePaymentSettingAction(formData, payment.id)
          }
          className="space-y-4"
        >
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
              <Input placeholder="Name" value={payment.name} disabled />
            </FormControl>
            <FormMessage />
          </FormItem>

          <FormField
            control={form.control}
            name="instructionLink"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  {payment.instructionLink ? (
                    <Link
                      href={payment.instructionLink}
                      target={'__blank'}
                      className="text-text-link"
                    >
                      Instruction Link
                    </Link>
                  ) : (
                    'Instruction Link'
                  )}
                </FormLabel>
                <FormControl>
                  <Input placeholder="Instruction Link" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormItem>
            <FormLabel>Transaction Type</FormLabel>
            <FormControl>
              <Input
                placeholder="Transaction Type"
                value={payment.transactionType}
                disabled
              />
            </FormControl>
            <FormMessage />
          </FormItem>

          <FormField
            control={form.control}
            name="feeModel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fee Model</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    name="feeModel"
                  >
                    <SelectTrigger className="bg-background">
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
              <FormItem>
                <FormLabel>Vendor</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    name="vendor"
                  >
                    <SelectTrigger className="bg-background">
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
              <FormItem>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    name="status"
                  >
                    <SelectTrigger className="bg-background">
                      <SelectValue placeholder="Select Status" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup title="Status">
                        {['active', 'inactive'].map((status) => (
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
              <FormItem>
                <FormLabel>Minimum Amount</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Minimum Amount"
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

          <div className="w-full flex justify-end items-center">
            <SubmitButton />
          </div>
        </form>
      </Form>
    </>
  );
};

export default DetailPaymentChannel;
