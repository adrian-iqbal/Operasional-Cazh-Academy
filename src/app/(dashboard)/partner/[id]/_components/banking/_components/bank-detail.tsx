'use client';
import React from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import DropdownType from './dropdown-type';
import { PartnerBankingByIdType } from '@/app/(dashboard)/partner/partner';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { partnerBankingSchema } from '@/schemas';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useFormStatus } from 'react-dom';
import useActions from './actions';

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="mt-4" isLoading={pending}>
      Save
    </Button>
  );
};

const BankDetail = ({ data }: { data: PartnerBankingByIdType }) => {
  const { editPartnerBankingAction } = useActions();
  const form = useForm<z.infer<typeof partnerBankingSchema>>({
    resolver: zodResolver(partnerBankingSchema),
    defaultValues: {
      type: data?.type,
      clientId: data?.clientId,
      clientSecret: data?.clientSecret,
      url: data?.url,
    },
  });

  const datas = [
    { key: 'qty_transaction', label: 'Qty Transaction', value: 0 },
    { key: 'total_transaction', label: 'Total Transaction', value: 0 },
    { key: 'total_user', label: 'Total User', value: 0 },
    { key: 'active_user', label: 'Active User', value: 0 },
    { key: 'office', label: 'Office', value: 0 },
  ];

  return (
    <div className="p-4 space-y-2">
      <div className="flex flex-row items-center justify-between py-4 flex-wrap mobileS:gap-4">
        {datas.map((data) => {
          return (
            <Card key={data.label} className="laptop:w-1/6 mobileS:w-full">
              <CardHeader>
                <CardDescription className="text-xs">
                  {data.label}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div key={data.key} className="flex-1">
                  <div className="text-text-neutral-strong text-2xl">
                    {data.value}{' '}
                    {typeof data.value === 'number' && (
                      <span className="text-text-weak text-base">user</span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Banking Info</CardTitle>
          <CardDescription>Detail Banking Information</CardDescription>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form action={editPartnerBankingAction} className="space-y-4">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="flex justify-center items-center gap-8">
                    <FormLabel className="laptop:w-1/2">Type</FormLabel>
                    <FormControl>
                      <DropdownType
                        form={{
                          onChange: field.onChange,
                          value: field.value,
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="clientId"
                render={({ field }) => (
                  <FormItem className="flex justify-center items-center gap-8">
                    <FormLabel className="laptop:w-1/2">Client ID</FormLabel>
                    <FormControl>
                      <Input placeholder="Client ID" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="clientSecret"
                render={({ field }) => (
                  <FormItem className="flex justify-center items-center gap-8">
                    <FormLabel className="laptop:w-1/2">
                      Client Secret
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Client Secret" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem className="flex justify-center items-center gap-8">
                    <FormLabel className="laptop:w-1/2">URL</FormLabel>
                    <FormControl>
                      <Input placeholder="URL" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex w-full justify-end">
                <SubmitButton />
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
};

export default BankDetail;
