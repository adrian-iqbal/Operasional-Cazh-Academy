'use client';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { editPartnerSchema } from '@/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import { PartnerByIdType } from '../../../partner';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useCurrentParams } from '@/hooks';
import { CityType, PackageType, ProvinceType } from '@/app/(dashboard)/type';
import useActions from '../../_modal/actions';
import { Button } from '@/components/ui/button';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import FileUploadDropzone from '@/components/ui/file-upload-dropzone';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type EditPartnerFormProps = {
  data: PartnerByIdType;
  provinces: ProvinceType[];
  cities: CityType[];
  packages: PackageType[];
};

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" isLoading={pending}>
      Save
    </Button>
  );
};

const CancelButton = ({ partnerId }: { partnerId: string }) => {
  return (
    <Link type="button" href={`/partner/${partnerId}`}>
      <Button variant={'outline'}>Cancel</Button>
    </Link>
  );
};

const MainPartnerSection = ({
  form,
}: {
  form: UseFormReturn<z.infer<typeof editPartnerSchema>>;
}) => {
  return (
    <div className="laptop:w-1/2 mobileS:w-full p-2">
      <Card>
        <CardHeader>
          <CardTitle>Edit Partner Form</CardTitle>
          <CardDescription>
            Please fill up this form to edit partner
          </CardDescription>
        </CardHeader>

        <CardContent>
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
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email" type="email" {...field} />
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
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    name="status"
                  >
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Status</SelectLabel>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
      </Card>
    </div>
  );
};

const LocationPartnerSection = ({
  form,
  currentParams,
  replace,
  provinces,
  cities,
}: {
  form: UseFormReturn<z.infer<typeof editPartnerSchema>>;
  currentParams: URLSearchParams;
  replace: () => void;
  provinces: ProvinceType[];
  cities: CityType[];
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Location</CardTitle>
        <CardDescription>
          Please select the location of the partner
        </CardDescription>
      </CardHeader>

      <CardContent>
        <FormField
          control={form.control}
          name="province"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Province</FormLabel>
              <FormControl>
                <Select
                  onValueChange={(value: string) => {
                    currentParams.set('provinceName', value);
                    replace();
                    field.onChange(value);
                  }}
                  defaultValue={field.value}
                  name="province"
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue placeholder="Select a province" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Province</SelectLabel>
                      {provinces.map((province) => (
                        <SelectItem
                          key={province.provinceId}
                          value={province.name}
                        >
                          {province.name}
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
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>City</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  name="city"
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue placeholder="Select a city" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>City</SelectLabel>
                      {cities.map((city) => (
                        <SelectItem key={city.cityId} value={city.name}>
                          {city.name}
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
      </CardContent>
    </Card>
  );
};

const PackagePartnerSection = ({
  form,
  packages,
}: {
  form: UseFormReturn<z.infer<typeof editPartnerSchema>>;
  packages: PackageType[];
}) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Package</CardTitle>
        <CardDescription>
          Please select package type for the partner
        </CardDescription>

        <CardContent>
          <FormField
            control={form.control}
            name="package"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Package</FormLabel>
                <FormControl>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    name="package"
                  >
                    <SelectTrigger className="w-full bg-background">
                      <SelectValue placeholder="Select a package" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Package</SelectLabel>
                        {packages &&
                          packages.map((packageData: PackageType) => (
                            <SelectItem
                              key={packageData.id}
                              value={packageData.id}
                            >
                              {packageData.name}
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
        </CardContent>
      </CardHeader>
    </Card>
  );
};

const ImagePartnerSection = ({
  form,
  setImages,
  images,
  partnerId,
}: {
  form: UseFormReturn<z.infer<typeof editPartnerSchema>>;
  setImages: (images: { image: string; imageHeaderPrinter: string }) => void;
  images: { image: string; imageHeaderPrinter: string };
  partnerId: string;
}) => {
  return (
    <div className="w-full p-2">
      <Card>
        <CardHeader>
          <CardTitle>Partner Image</CardTitle>
          <CardDescription>Please select image for partner</CardDescription>
        </CardHeader>

        <CardContent>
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
          <FormField
            control={form.control}
            name="imageHeaderPrinter"
            render={() => (
              <FormItem>
                <FormLabel>Image Header Printer</FormLabel>
                <FormControl>
                  <FileUploadDropzone
                    folder="partner"
                    onUploadedFile={async (urls: string[]) =>
                      setImages({ ...images, imageHeaderPrinter: urls[0] })
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-4 items-center justify-end mt-4">
            <CancelButton {...{ partnerId }} />
            <SubmitButton />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const EditPartnerForm = ({
  data,
  provinces,
  cities,
  packages,
}: EditPartnerFormProps) => {
  const { currentParams, replace } = useCurrentParams();
  const { editPartnerAction } = useActions();
  const [images, setImages] = useState<{
    image: string;
    imageHeaderPrinter: string;
  }>({
    image: data.image,
    imageHeaderPrinter: data.imageHeaderPrinter as string,
  });
  const form = useForm<z.infer<typeof editPartnerSchema>>({
    resolver: zodResolver(editPartnerSchema),
    defaultValues: {
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
      city: data.city ?? '',
      company: data.company,
      image: data.image,
      status: data.status,
      imageHeaderPrinter: data.imageHeaderPrinter ?? '',
      package: data.package,
      pic: data.pic,
      picPhone: data.picPhone,
      province: data.province ?? '',
    },
  });

  return (
    <Form {...form}>
      <form
        action={(formData: FormData) =>
          editPartnerAction(formData, data.id, images)
        }
        method="POST"
        encType="multipart/form-data"
        className="mt-4 flex flex-wrap"
      >
        <MainPartnerSection {...{ form }} />

        <div className="laptop:w-1/2 mobileS:w-full p-2 flex flex-col gap-2">
          <LocationPartnerSection
            {...{ form, currentParams, replace, provinces, cities }}
          />
          <PackagePartnerSection {...{ form, packages }} />
        </div>
        <ImagePartnerSection
          {...{ form, setImages, images, partnerId: data.id }}
        />
      </form>
    </Form>
  );
};

export default EditPartnerForm;
