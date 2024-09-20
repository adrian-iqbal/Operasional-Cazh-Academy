'use client';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { addPartnerSchema } from '@/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import useActions from '../../_modal/actions';
import { Button } from '@/components/ui/button';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { useState } from 'react';
import FileUploadDropzone from '@/components/ui/file-upload-dropzone';

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" isLoading={pending}>
      Save
    </Button>
  );
};

const CancelButton = () => {
  return (
    <Link type="button" href={`/partner`}>
      <Button variant={'outline'}>Cancel</Button>
    </Link>
  );
};

const AddPartnerForm = () => {
  const { addPartnerAction } = useActions();
  const [images, setImages] = useState<{
    image: string;
    imageHeaderPrinter: string;
  }>({
    image: '',
    imageHeaderPrinter: '',
  });

  const form = useForm<z.infer<typeof addPartnerSchema>>({
    resolver: zodResolver(addPartnerSchema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      pic: '',
      picPhone: '',
      image:
        'https://cazh-cdn.sgp1.digitaloceanspaces.com/partner/PT-Cash-Card_F367EEQUE.jpg.jpg',
    },
  });

  return (
    <Form {...form}>
      <form
        action={(formData: FormData) => addPartnerAction(formData, images)}
        method="POST"
        encType="multipart/form-data"
        className="space-y-4"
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
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address</FormLabel>
              <FormControl>
                <Input placeholder="Address" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Company</FormLabel>
              <FormControl>
                <Input placeholder="Company" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="Email Address" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input placeholder="Phone" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="pic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>PIC</FormLabel>
              <FormControl>
                <Input placeholder="PIC" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="picPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>PIC Phone</FormLabel>
              <FormControl>
                <Input placeholder="PIC Phone" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="image"
          render={() => (
            <FormItem>
              <FormLabel>Image</FormLabel>
              <FormControl>
                <FileUploadDropzone
                  folder="partner"
                  onUploadedFile={async (urls: string[]) =>
                    setImages({ ...images, image: urls[0] })
                  }
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-2 justify-end">
          <CancelButton />
          <SubmitButton />
        </div>
      </form>
    </Form>
  );
};

export default AddPartnerForm;
